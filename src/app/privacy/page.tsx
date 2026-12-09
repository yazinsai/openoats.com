import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { REPO_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy · OpenOats",
  description: "What OpenOats does with your audio, transcripts and Google account data.",
  alternates: { canonical: "/privacy" },
};

const UPDATED = "December 9, 2026";
const CONTACT = "support@openoats.com";

function H({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-12 text-[22px] font-semibold tracking-tight text-ink">{children}</h2>;
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 text-[16px] leading-[1.7] text-ink-2">{children}</p>;
}

function L({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="mt-4 space-y-2 list-disc pl-5 text-[16px] leading-[1.7] text-ink-2">
      {items.map((x, i) => (
        <li key={i}>{x}</li>
      ))}
    </ul>
  );
}

export default function PrivacyPage() {
  return (
    <div className="flex flex-col flex-1 min-h-screen">
      <Nav />
      <main className="flex-1 px-5 sm:px-10 py-20 sm:py-28">
        <article className="mx-auto max-w-[720px]">
          <h1 className="text-[36px] sm:text-[44px] font-semibold tracking-tight text-ink">Privacy Policy</h1>
          <p className="mt-3 text-[14px] font-mono text-ink-3">Last updated {UPDATED}</p>

          <P>
            OpenOats is a free, open-source meeting recorder for Mac. It runs on your Mac. OpenOats has no servers and
            no accounts, and its developer never receives your recordings, transcripts, notes or Google data. This page
            explains what the app does with your data, including the optional Google account connection.
          </P>

          <H>Recordings, transcripts and notes</H>
          <L
            items={[
              "Audio is recorded to your Mac. Transcripts and notes are written as files in a folder you choose.",
              "By default, transcription runs on your Mac and nothing is uploaded.",
              "If you choose a cloud transcription or notes provider in Settings (for example OpenAI, Anthropic or Gemini), the app sends audio or transcript text directly from your Mac to that provider, under that provider's terms, using your own API key. API keys are stored in the macOS Keychain.",
            ]}
          />

          <H>Google account (optional)</H>
          <P>
            You can connect a Google account in Settings. It is off unless you turn it on. When connected, OpenOats asks
            Google for these permissions and uses them only for the features below:
          </P>
          <L
            items={[
              <>
                <strong className="text-ink">Google Calendar, read-only events</strong> (
                <code className="font-mono text-[14px]">calendar.events.readonly</code>): when a recording stops, the
                app reads the events on your primary calendar that overlap the recording (title, start and end time,
                whether there are other attendees or a call link, and whether you declined). It uses them only to name
                that meeting after its calendar event. Events are not stored, other than the chosen title in your
                meeting file.
              </>,
              <>
                <strong className="text-ink">Google Drive, only files the app creates</strong> (
                <code className="font-mono text-[14px]">drive.file</code>): the app creates one folder in your Drive
                and uploads your meeting files (notes, transcript and, if you keep audio, the recordings) into it. It
                cannot see or change any other file in your Drive.
              </>,
            ]}
          />
          <P>
            Google data goes only between your Mac and Google, over encrypted HTTPS connections. It is never sent to the
            developer of OpenOats, to any AI model or provider, or to anyone else, never sold, never used for
            advertising, and never used to train AI models. The sign-in token is stored in your Mac&apos;s Keychain,
            which encrypts it and limits access to OpenOats.
          </P>
          <P>
            OpenOats&apos;s use and transfer to any other app of information received from Google APIs will adhere to
            the{" "}
            <a
              href="https://developers.google.com/terms/api-services-user-data-policy"
              className="text-moss underline underline-offset-2"
            >
              Google API Services User Data Policy
            </a>
            , including the Limited Use requirements.
          </P>
          <P>
            To disconnect, click Disconnect in OpenOats Settings, which revokes the token and deletes it from your Mac.
            You can also remove access at{" "}
            <a href="https://myaccount.google.com/permissions" className="text-moss underline underline-offset-2">
              myaccount.google.com/permissions
            </a>
            . Files already uploaded stay in your Drive until you delete them.
          </P>

          <H>Other network use</H>
          <L
            items={[
              "The app checks GitHub for updates.",
              "This website uses Google Analytics to count visits. The app itself has no analytics.",
            ]}
          />

          <H>Deleting your data</H>
          <P>
            Everything OpenOats keeps is on your Mac: delete the meeting files in your notes folder and the app&apos;s
            folder in ~/Library/Application Support/OpenOats. Uninstalling the app removes nothing from your Google
            account; use the links above for that.
          </P>

          <H>Contact</H>
          <P>
            Questions: email <a href={`mailto:${CONTACT}`} className="text-moss underline underline-offset-2">{CONTACT}</a>{" "}
            or open an issue on{" "}
            <a href={`${REPO_URL}/issues`} className="text-moss underline underline-offset-2">
              GitHub
            </a>
            . If this policy changes, the date above changes with it.
          </P>
        </article>
      </main>
      <Footer />
    </div>
  );
}
