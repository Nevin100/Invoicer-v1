import LoginForm from "./LoginForm";
import { pageMetadata } from "@/lib/site";

const description =
  "Log in to Invoicer to manage your invoices, clients, expenses and AI business reports.";

export const metadata = pageMetadata("Log in", description, "/login");

const Login = () => {
  return (
    <div className="font-['Archivo'] flex justify-center items-center">
        <LoginForm/>
    </div>
  )
}

export default Login
