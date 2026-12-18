import CheckoutRedirectPage from "./checkout-redirect-page";

export const metadata = {
  title: "Secure checkout",
  robots: { index: false, follow: false },
};

export default function PayPage() {
  return <CheckoutRedirectPage />;
}
