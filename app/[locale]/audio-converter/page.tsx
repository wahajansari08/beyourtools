import { localizeMetadata } from "@/lib/i18n-content";
import type { Metadata } from "next";
import AudioToolPage from "@/components/audio/AudioToolPage";
import AudioConverterClient from "./AudioConverterClient";
import { createToolMetadata } from "@/lib/seo";

const __enMetadata: Metadata = createToolMetadata({
  title: "Audio Converter - Convert Audio Formats Free | BeYourTools",
  description: "Convert audio files between MP3, WAV, OGG, FLAC, M4A and Opus formats online for free. Browser-based, no upload, instant download.",
  keywords: "audio converter, convert audio online, mp3 to wav, wav to ogg, flac converter, audio format converter",
  path: "/audio-converter",
});

export default function AudioConverterPage() {
  return (
    <AudioToolPage
      slug="audio-converter"
      title="Audio Converter"
      categoryLabel="Converters"
      tagline="Convert audio files between MP3, WAV, OGG, FLAC, M4A, and Opus - pick your output format and bitrate, then download."
      description="Free online audio converter supporting MP3, WAV, OGG, FLAC, M4A, and Opus. All conversion happens in your browser."
      howTo={[
        { title: "Choose output format", text: "Select the format you want to convert to from the buttons above." },
        { title: "Set bitrate (optional)", text: "For MP3, M4A and Opus, pick a bitrate. OGG uses a fixed quality level, so no bitrate choice applies to it." },
        { title: "Upload audio", text: "Drop your audio file or click to browse." },
        { title: "Convert and download", text: "Click Convert, preview the result, then download." },
      ]}
      features={[
        "Convert to MP3, WAV, OGG, FLAC, M4A, Opus",
        "Selectable bitrate for lossy formats",
        "Supports most common input formats",
        "Audio preview before and after",
        "100% in-browser, no server upload",
      ]}
      formats={["MP3", "WAV", "OGG", "FLAC", "M4A", "AAC", "Opus", "WebM", "MP4"]}
      faqs={[
        { question: "Which output formats are available?", answer: "MP3, WAV, OGG Vorbis, FLAC, M4A (AAC), and Opus." },
        { question: "Can I convert MP4 to audio?", answer: "Yes - upload an MP4 file and select your desired audio format. The video stream is stripped automatically." },
        { question: "Is FLAC lossless?", answer: "Yes, FLAC is a lossless format. Converting lossy MP3 to FLAC won't recover quality lost during MP3 compression, but it won't degrade further." },
        { question: "Can I convert Spotify downloads to MP3?", answer: "No. Spotify downloads are encrypted for playback inside the Spotify app only, so no converter can turn them into MP3 files. This converter works on audio files you own, between MP3, WAV, OGG, FLAC, M4A, and Opus. If you want to know when a year of Spotify listening becomes a recap, see our blog guide When Is Spotify Wrapped 2026?" },
        { question: "What bitrate should I choose for MP3?", answer: "The buttons offer 64k, 96k, 128k, 192k, 256k and 320k, and 192k is the default. Use 128k for voice or spoken word, 192k for most music, and 320k when you want the best MP3 quality and do not mind the larger file. Size follows bitrate times seconds divided by 8, so a 3 minute song is about 4.3 MB at 192k and about 7.2 MB at 320k. The same bitrate choices apply to M4A and Opus." },
        { question: "Does converting MP3 to MP3 lose quality?", answer: "Yes, a little. The converter always re-encodes the audio, even when the input and output format are the same, so an MP3 converted to MP3 goes through the encoder again and loses a little quality each time. Convert from the original file instead of from an MP3 copy whenever you can." },
        { question: "Why is there no bitrate choice for WAV, FLAC or OGG?", answer: "WAV is uncompressed audio and FLAC is lossless, so a bitrate does not apply to either one: the file size follows the recording itself. OGG uses a fixed Vorbis quality level instead of a bitrate, so the bitrate buttons have no effect on an OGG output even though they still show. The bitrate choice only changes the result for MP3, M4A and Opus." },
      ]}
    >
      <AudioConverterClient />
    </AudioToolPage>
  );
}


export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return localizeMetadata(locale, "audio-converter", __enMetadata);
}
