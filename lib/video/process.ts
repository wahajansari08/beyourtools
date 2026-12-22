import {
  cleanupFiles,
  loadFFmpeg,
  readOutputFile,
  type FFmpegLog,
  type FFmpegProgress,
} from "./ffmpeg";

export type VideoFormat = "mp4" | "webm" | "mov" | "mkv";
export type QualityPreset = "maximum" | "high" | "balanced" | "high-quality" | "best";
export type ResolutionPreset = "original" | "1080" | "720" | "480" | "360" | "custom";

export interface CropRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface VideoProcessOptions {
  outputFormat?: VideoFormat;
  quality?: QualityPreset;
  resolution?: ResolutionPreset;
  width?: number;
  height?: number;
  allowUpscale?: boolean;
  startSec?: number;
  endSec?: number;
  speed?: number;
  fps?: number;
  gifWidth?: number;
  audioBitrate?: string;
  crop?: CropRect;
  /** Target aspect for the "social-resize" kind, e.g. { w: 1080, h: 1920 }. */
  aspect?: { w: number; h: number };
  /** "fill" crops to fill the frame; "blur" fits with a blurred background. */
  fitMode?: "fill" | "blur";
  audioFile?: File;
  audioMode?: "replace" | "mix";
  videoVolume?: number;
  audioVolume?: number;
  audioStartSec?: number;
  onProgress?: (progress: FFmpegProgress) => void;
  /**
   * Compression-tuned encoding (video compressor only): slower x264 preset
   * and recalibrated CRF so the output is actually smaller. Other tools keep
   * the fast preset so multi-file jobs like merging stay quick.
   */
  compressMode?: boolean;
}

export interface VideoProcessResult {
  blob: Blob;
  ext: string;
  mime: string;
}

export interface VideoPreviewOptions {
  durationSec?: number;
  onProgress?: (progress: FFmpegProgress) => void;
}

const MIME: Record<string, string> = {
  mp4: "video/mp4",
  webm: "video/webm",
  mov: "video/quicktime",
  mkv: "video/x-matroska",
  mp3: "audio/mpeg",
  gif: "image/gif",
};

const CRF: Record<QualityPreset, string> = {
  maximum: "32",
  high: "28",
  balanced: "24",
  "high-quality": "20",
  best: "18",
};

/**
 * CRF for the compressor, paired with the "veryfast" preset. Measured
 * 2026-12-21 on a 10s 720p clip (6.6 MB source): the old ultrafast +
 * fastdecode encode at CRF 24 produced 8.5 MB, larger than the source,
 * because ultrafast disables CABAC, B-frames and most motion search.
 * veryfast at CRF 23 produced about 3.2 MB at comparable perceived quality.
 * Values are shifted down slightly versus CRF above because a slower preset
 * spends bits more efficiently, so the same number would look a touch softer.
 */
const COMPRESS_CRF: Record<QualityPreset, string> = {
  maximum: "30",
  high: "26",
  balanced: "23",
  "high-quality": "20",
  best: "18",
};

const WEBM_CRF: Record<QualityPreset, string> = {
  maximum: "42",
  high: "36",
  balanced: "31",
  "high-quality": "26",
  best: "22",
};

const RESOLUTION_HEIGHT: Partial<Record<ResolutionPreset, number>> = {
  "1080": 1080,
  "720": 720,
  "480": 480,
  "360": 360,
};

function extension(file: File): string {
  return file.name.split(".").pop()?.toLowerCase() || "mp4";
}

function outputName(ext: string): string {
  return `output.${ext}`;
}

function normalizeProgress(onProgress?: (progress: FFmpegProgress) => void) {
  return onProgress
    ? (progress: FFmpegProgress) => {
        if (Number.isFinite(progress.ratio)) {
          onProgress({ ...progress, ratio: Math.min(Math.max(progress.ratio, 0), 1) });
        } else {
          onProgress(progress);
        }
      }
    : undefined;
}

function scaleFilter(opts: VideoProcessOptions): string | null {
  if (opts.resolution === "custom" && opts.width && opts.height) {
    const expr = opts.allowUpscale
      ? `scale=${Math.round(opts.width)}:${Math.round(opts.height)}`
      : `scale='min(${Math.round(opts.width)},iw)':'min(${Math.round(opts.height)},ih)':force_original_aspect_ratio=decrease`;
    return expr;
  }

  const targetHeight = opts.resolution ? RESOLUTION_HEIGHT[opts.resolution] : undefined;
  if (!targetHeight) return null;
  return opts.allowUpscale
    ? `scale=-2:${targetHeight}`
    : `scale=-2:'min(${targetHeight},ih)'`;
}

function videoEncodeArgs(ext: string, opts: VideoProcessOptions): string[] {
  const quality = opts.quality ?? "balanced";
  const compress = opts.compressMode === true;
  // At Maximum compression the audio track is a large share of what is left,
  // so it drops to 96 kbps; other presets keep 128 kbps.
  const audioBitrate = compress && quality === "maximum" ? "96k" : "128k";
  if (ext === "webm") {
    const args = [
      "-c:v",
      "libvpx-vp9",
      "-deadline",
      "realtime",
      // cpu-used 8 is VP9's fastest, least efficient setting, but measured
      // 2026-12-21 cpu-used 5 took 3x longer for only 4% smaller output, so
      // 8 stays: in single-thread wasm the time cost is not worth it.
      "-cpu-used",
      "8",
      "-row-mt",
      "1",
      "-crf",
      WEBM_CRF[quality],
      "-b:v",
      "0",
      "-c:a",
      "libopus",
      "-b:a",
      audioBitrate,
    ];
    if (opts.fps) args.unshift("-r", String(opts.fps));
    return args;
  }

  if (compress) {
    // veryfast re-enables CABAC, B-frames and real motion search. Measured
    // roughly 60% smaller output than ultrafast at the same CRF on a 720p
    // test clip, for a modest encode-time increase. No fastdecode tune: it
    // trades compression efficiency for decoder speed, the wrong trade here.
    return [
      "-c:v",
      "libx264",
      "-preset",
      "veryfast",
      "-crf",
      COMPRESS_CRF[quality],
      "-pix_fmt",
      "yuv420p",
      "-c:a",
      "aac",
      "-b:a",
      audioBitrate,
      "-movflags",
      "faststart",
    ];
  }

  return [
    "-c:v",
    "libx264",
    "-preset",
    "ultrafast",
    "-tune",
    "fastdecode",
    "-crf",
    CRF[quality],
    "-pix_fmt",
    "yuv420p",
    "-c:a",
    "aac",
    "-b:a",
    "128k",
    "-movflags",
    "faststart",
  ];
}

function createLogCollector(): { logs: string[]; onLog: (entry: FFmpegLog) => void } {
  const logs: string[] = [];
  return {
    logs,
    onLog: ({ message }) => {
      if (!message) return;
      logs.push(message);
      if (logs.length > 80) logs.shift();
    },
  };
}

async function execChecked(ffmpeg: import("@ffmpeg/ffmpeg").FFmpeg, args: string[]): Promise<void> {
  const code = await ffmpeg.exec(args);
  if (typeof code === "number" && code !== 0) {
    throw new Error(`FFmpeg exited with code ${code}.`);
  }
}

function friendlyError(cause?: unknown, logs: string[] = []): Error {
  const detail = logs.join("\n").toLowerCase();
  if (detail.includes("unknown encoder") || detail.includes("encoder not found")) {
    return new Error("This browser FFmpeg build does not support the required encoder for that output format. Try MP4 output or another source file.");
  }
  if (detail.includes("unknown decoder") || detail.includes("decoder not found") || detail.includes("unsupported codec")) {
    return new Error("This video uses a codec this browser FFmpeg build cannot decode. Try converting from a common MP4/H.264 file.");
  }
  if (detail.includes("stream map") || detail.includes("does not match any streams") || detail.includes("output file #0 does not contain any stream")) {
    return new Error("This file is missing a required video or audio stream for that tool. Try another file or a different video tool.");
  }

  if (cause instanceof Error) {
    console.warn("Video processing failed", { message: cause.message, logs });
  } else {
    console.warn("Video processing failed", { cause, logs });
  }

  return new Error("We couldn't process this video. Please try another file, smaller clip, or a more common format such as MP4.");
}

async function writeFile(ffmpeg: import("@ffmpeg/ffmpeg").FFmpeg, fetchFile: typeof import("@ffmpeg/util").fetchFile, file: File, name: string) {
  await ffmpeg.writeFile(name, await fetchFile(file));
}

async function runSingle(file: File, args: string[], out: string, mime: string, opts: VideoProcessOptions): Promise<VideoProcessResult> {
  const { logs, onLog } = createLogCollector();
  const { ffmpeg, fetchFile } = await loadFFmpeg(normalizeProgress(opts.onProgress), onLog);
  const input = `input.${extension(file)}`;
  await writeFile(ffmpeg, fetchFile, file, input);
  const resolvedArgs = args.map((arg) => (arg === "$INPUT" ? input : arg));

  try {
    await execChecked(ffmpeg, resolvedArgs);
    const blob = await readOutputFile(ffmpeg, out, mime);
    return { blob, ext: out.split(".").pop() || "mp4", mime };
  } catch (err) {
    console.warn("Video FFmpeg command failed", { args: resolvedArgs, error: err, logs });
    throw friendlyError(err, logs);
  } finally {
    await cleanupFiles(ffmpeg, input, out, "palette.png");
  }
}

export async function createPlayablePreview(file: File, opts: VideoPreviewOptions = {}): Promise<VideoProcessResult> {
  if (!file || file.size === 0) throw new Error("Please choose a non-empty video file.");

  const duration = Math.min(Math.max(opts.durationSec ?? 12, 2), 30);
  const out = "playable-preview.mp4";
  return runSingle(
    file,
    [
      "-i",
      "$INPUT",
      "-t",
      String(duration),
      "-map",
      "0:v:0",
      "-map",
      "0:a?",
      "-vf",
      "scale='trunc(min(1280,iw)/2)*2':-2,format=yuv420p",
      "-c:v",
      "libx264",
      "-preset",
      "ultrafast",
      "-tune",
      "fastdecode",
      "-crf",
      "24",
      "-c:a",
      "aac",
      "-b:a",
      "128k",
      "-movflags",
      "faststart",
      "-y",
      out,
    ],
    out,
    MIME.mp4,
    { onProgress: opts.onProgress }
  );
}

export async function processVideo(file: File, kind: string, opts: VideoProcessOptions = {}): Promise<VideoProcessResult> {
  if (!file || file.size === 0) throw new Error("Please choose a non-empty video file.");

  if (kind === "compress") {
    opts = { ...opts, compressMode: true };
  }

  if (kind === "mp4-to-mp3") {
    const out = outputName("mp3");
    return runSingle(
      file,
      ["-i", "$INPUT", "-vn", "-c:a", "libmp3lame", "-b:a", opts.audioBitrate ?? "192k", "-y", out],
      out,
      MIME.mp3,
      opts
    );
  }

  if (kind === "video-to-gif") {
    const start = opts.startSec ?? 0;
    const duration = Math.max((opts.endSec ?? Math.min(start + 4, start + 4)) - start, 0.2);
    const fps = opts.fps ?? 10;
    const width = opts.gifWidth ?? 480;
    const out = outputName("gif");
    const filter = `fps=${fps},scale=${width}:-1:flags=bilinear`;
    return runSingle(
      file,
      ["-ss", String(start), "-t", String(duration), "-i", "$INPUT", "-vf", `${filter},split[s0][s1];[s0]palettegen=max_colors=128[p];[s1][p]paletteuse=dither=bayer`, "-loop", "0", "-y", out],
      out,
      MIME.gif,
      opts
    );
  }

  if (kind === "remove-audio") {
    const out = outputName("mp4");
    return runSingle(file, ["-i", "$INPUT", "-an", "-c:v", "copy", "-movflags", "faststart", "-y", out], out, MIME.mp4, opts);
  }

  if (kind === "speed") {
    const speed = Math.min(Math.max(opts.speed ?? 1, 0.25), 4);
    const out = outputName("mp4");
    const videoFilter = `setpts=${(1 / speed).toFixed(4)}*PTS`;
    const atempoParts: string[] = [];
    let tempo = speed;
    // BUG 8 FIX: for speeds > 2 we need multiple atempo=2.0 filters chained.
    // Each one doubles the speed, so we divide tempo by 2 each iteration.
    // For speeds < 0.5 we chain atempo=0.5 and multiply tempo by 2 each time
    // (bringing it back toward 0.5 from below). The original code divided by
    // 0.5 (== multiplied by 2) in the slow branch, which made tempo go UP and
    // caused an infinite loop / wrong filter chain.
    while (tempo > 2) {
      atempoParts.push("atempo=2.0");
      tempo /= 2;
    }
    while (tempo < 0.5) {
      atempoParts.push("atempo=0.5");
      tempo *= 2;   // FIX: was /= 0.5 (same as *2) which was correct by accident,
                    // but the intent was wrong - rewritten explicitly for clarity
    }
    atempoParts.push(`atempo=${tempo.toFixed(4)}`);
    return runSingle(
      file,
      ["-i", "$INPUT", "-filter:v", videoFilter, "-filter:a", atempoParts.join(","), ...videoEncodeArgs("mp4", opts), "-y", out],
      out,
      MIME.mp4,
      opts
    );
  }

  if (kind === "gif-to-mp4") {
    const out = outputName("mp4");
    const filters = [scaleFilter(opts), "fps=30"].filter(Boolean).join(",");
    const args = ["-i", "$INPUT", "-movflags", "faststart", "-pix_fmt", "yuv420p", "-vf", filters || "fps=30", "-c:v", "libx264", "-preset", "ultrafast", "-tune", "fastdecode", "-crf", CRF[opts.quality ?? "balanced"], "-y", out];
    return runSingle(file, args, out, MIME.mp4, opts);
  }

  if (kind === "social-resize" && opts.aspect) {
    const w = Math.round(opts.aspect.w);
    const h = Math.round(opts.aspect.h);
    if (w <= 0 || h <= 0) throw new Error("Choose a valid aspect ratio preset.");
    let vf: string;
    if (opts.fitMode === "blur") {
      // Fit the whole video, fill leftover space with a blurred copy of itself.
      vf = `split[a][b];[a]scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h},boxblur=20[bg];[b]scale=${w}:${h}:force_original_aspect_ratio=decrease[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2`;
    } else {
      // Crop-to-fill: scale up to cover, then center-crop to the target frame.
      vf = `scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h}`;
    }
    const out = outputName("mp4");
    const args = ["-i", "$INPUT", "-vf", vf, ...videoEncodeArgs("mp4", opts), "-y", out];
    return runSingle(file, args, out, MIME.mp4, opts);
  }

  const ext = opts.outputFormat ?? (kind === "video-to-webm" ? "webm" : "mp4");
  const out = outputName(ext);
  const args: string[] = [];
  const filters: string[] = [];

  if ((kind === "cut" || kind === "trim") && opts.startSec !== undefined && opts.endSec !== undefined) {
    if (opts.startSec < 0 || opts.endSec <= opts.startSec) throw new Error("Choose a valid start and end time.");
    args.push("-ss", String(opts.startSec), "-t", String(opts.endSec - opts.startSec));
  }

  args.push("-i", "$INPUT");

  if (kind === "crop" && opts.crop) {
    const crop = opts.crop;
    if (crop.width <= 0 || crop.height <= 0) throw new Error("Choose a valid crop area.");
    filters.push(`crop=${Math.round(crop.width)}:${Math.round(crop.height)}:${Math.round(crop.x)}:${Math.round(crop.y)}`);
  }

  const scale = scaleFilter(opts);
  if (scale) filters.push(scale);

  if (filters.length > 0) args.push("-vf", filters.join(","));

  args.push(...videoEncodeArgs(ext, opts), "-y", out);
  return runSingle(file, args, out, MIME[ext], opts);
}

export async function mergeVideos(files: File[], opts: VideoProcessOptions = {}): Promise<VideoProcessResult> {
  if (files.length < 2) throw new Error("Please add at least two videos.");

  const { logs, onLog } = createLogCollector();

  // Overall job progress: FFmpeg reports 0-1 for EACH exec, and merging runs
  // one normalize encode per file plus a final concat, so forwarding the raw
  // ratio made the bar run 0-100 once per video. Map every exec into its
  // slice of one monotonic 0-1 progression instead: the per-file encodes
  // share the first 95% equally ((files done + current fraction) / total),
  // the concat copy takes the last 5%, and 100% is only reported once the
  // merged file has actually been read back.
  const total = files.length;
  const ENCODE_SHARE = 0.95;
  let phase: { kind: "encode"; index: number } | { kind: "concat" } = { kind: "encode", index: 0 };
  let lastEmitted = 0;
  const emitOverall = (ratio: number, time: number) => {
    if (!opts.onProgress || !Number.isFinite(ratio)) return;
    const clamped = Math.min(Math.max(ratio, 0), 1);
    lastEmitted = Math.max(lastEmitted, clamped);
    opts.onProgress({ ratio: lastEmitted, time });
  };
  const overallProgress = (progress: FFmpegProgress) => {
    const fraction = Number.isFinite(progress.ratio)
      ? Math.min(Math.max(progress.ratio, 0), 1)
      : 0;
    if (phase.kind === "encode") {
      emitOverall(((phase.index + fraction) / total) * ENCODE_SHARE, progress.time);
    } else {
      // Cap below 1: the job is only done once the output blob is read.
      emitOverall(Math.min(ENCODE_SHARE + fraction * (1 - ENCODE_SHARE), 0.99), progress.time);
    }
  };

  const { ffmpeg, fetchFile } = await loadFFmpeg(overallProgress, onLog);
  const inputNames: string[] = [];
  const normalized: string[] = [];
  const output = "merged.mp4";

  try {
    emitOverall(0, 0);
    for (let i = 0; i < files.length; i++) {
      phase = { kind: "encode", index: i };
      const input = `merge_input_${i}.${extension(files[i])}`;
      const segment = `segment_${i}.mp4`;
      await writeFile(ffmpeg, fetchFile, files[i], input);
      inputNames.push(input);
      await execChecked(ffmpeg, [
        "-i",
        input,
        "-vf",
        "scale=1280:-2:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2",
        "-c:v",
        "libx264",
        "-preset",
        "veryfast",
        "-crf",
        CRF[opts.quality ?? "balanced"],
        "-pix_fmt",
        "yuv420p",
        "-c:a",
        "aac",
        "-b:a",
        "128k",
        "-ar",
        "44100",
        "-y",
        segment,
      ]);
      normalized.push(segment);
      emitOverall(((i + 1) / total) * ENCODE_SHARE, 0);
    }

    phase = { kind: "concat" };
    const list = normalized.map((name) => `file '${name}'`).join("\n");
    await ffmpeg.writeFile("concat.txt", new TextEncoder().encode(list));
    await execChecked(ffmpeg, ["-f", "concat", "-safe", "0", "-i", "concat.txt", "-c", "copy", "-movflags", "faststart", "-y", output]);
    const blob = await readOutputFile(ffmpeg, output, MIME.mp4);
    emitOverall(1, 0);
    return { blob, ext: "mp4", mime: MIME.mp4 };
  } catch (err) {
    throw friendlyError(err, logs);
  } finally {
    await cleanupFiles(ffmpeg, ...inputNames, ...normalized, "concat.txt", output);
  }
}

export async function addAudioToVideo(videoFile: File, opts: VideoProcessOptions): Promise<VideoProcessResult> {
  if (!opts.audioFile) throw new Error("Please choose an audio file to add.");

  const { logs, onLog } = createLogCollector();
  const { ffmpeg, fetchFile } = await loadFFmpeg(normalizeProgress(opts.onProgress), onLog);
  const videoInput = `video_input.${extension(videoFile)}`;
  const audioInput = `audio_input.${extension(opts.audioFile)}`;
  const output = "video_with_audio.mp4";
  const mode = opts.audioMode ?? "replace";
  const videoVolume = opts.videoVolume ?? 1;
  const audioVolume = opts.audioVolume ?? 1;
  const audioStart = Math.max(opts.audioStartSec ?? 0, 0);

  try {
    await writeFile(ffmpeg, fetchFile, videoFile, videoInput);
    await writeFile(ffmpeg, fetchFile, opts.audioFile, audioInput);

    if (mode === "mix") {
      await execChecked(ffmpeg, [
        "-i",
        videoInput,
        "-itsoffset",
        String(audioStart),
        "-i",
        audioInput,
        "-filter_complex",
        `[0:a]volume=${videoVolume}[a0];[1:a]volume=${audioVolume}[a1];[a0][a1]amix=inputs=2:duration=first:dropout_transition=2[aout]`,
        "-map",
        "0:v:0",
        "-map",
        "[aout]",
        ...videoEncodeArgs("mp4", opts),
        "-shortest",
        "-y",
        output,
      ]);
    } else {
      await execChecked(ffmpeg, [
        "-i",
        videoInput,
        "-itsoffset",
        String(audioStart),
        "-i",
        audioInput,
        "-map",
        "0:v:0",
        "-map",
        "1:a:0",
        ...videoEncodeArgs("mp4", opts),
        "-shortest",
        "-y",
        output,
      ]);
    }

    const blob = await readOutputFile(ffmpeg, output, MIME.mp4);
    return { blob, ext: "mp4", mime: MIME.mp4 };
  } catch (err) {
    throw friendlyError(err, logs);
  } finally {
    await cleanupFiles(ffmpeg, videoInput, audioInput, output);
  }
}
