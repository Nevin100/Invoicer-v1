import SignupForm from "./SignupForm";
import { pageMetadata } from "@/lib/site";

const description =
  "Create a free Invoicer account and get 200 credits to send invoices, track expenses and manage clients.";

export const metadata = pageMetadata("Create your account", description, "/signup");

export default function SignupPage() {
  return <SignupForm />;
}
