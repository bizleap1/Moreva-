import OrderTrackingClient from "@/components/OrderTrackingClient";

export const metadata = {
  title: "Track Your Order",
  description: "Verify your MOREVA order number and registered email or mobile to check shipment status.",
  alternates: { canonical: "/track-order" },
};

export default async function TrackOrderPage({ searchParams }) {
  const params = await searchParams;
  const initialOrder = typeof params?.order === "string" ? params.order : "";

  return (
    <section className="wrap inner-page narrow">
      <header className="inner-head">
        <h1>Track Your Order</h1>
        <p className="lead">
          Verify your order number along with your registered email address or mobile
          number.
        </p>
      </header>
      <OrderTrackingClient initialOrder={initialOrder} />
    </section>
  );
}
