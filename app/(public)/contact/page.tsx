import InfoPage from "@/components/Home/InfoPage";
import ContactForm from "./ContactForm";
import { pageMetadata } from "@/lib/site";

const description =
  "Questions about Invoicer, billing or your account? Send a message and get a reply by email.";

export const metadata = pageMetadata("Contact", description, "/contact");

export default function ContactPage() {
  return (
    <InfoPage
      title="Contact"
      path="/contact"
      intro="Ask a question, report a problem or request account help. Replies go to the email you enter."
    >
      <ContactForm />
    </InfoPage>
  );
}
