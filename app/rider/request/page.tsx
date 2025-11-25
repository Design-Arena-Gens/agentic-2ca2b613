"use client";
import { useState } from "react";
import { useTranslations } from "@/components/i18n/useTranslations";
import { createRide, type PaymentMethod } from "@/lib/storage";
import Link from "next/link";

const cities = [
  { value: "algiers", labelKey: "common.city.algiers" },
  { value: "oran", labelKey: "common.city.oran" },
  { value: "constantine", labelKey: "common.city.constantine" },
  { value: "annaba", labelKey: "common.city.annaba" },
  { value: "blida", labelKey: "common.city.blida" },
  { value: "setif", labelKey: "common.city.setif" },
  { value: "tizi", labelKey: "common.city.tizi" }
];

export default function RiderRequestPage() {
  const t = useTranslations();
  const [city, setCity] = useState("algiers");
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [offer, setOffer] = useState<number>(400);
  const [payment, setPayment] = useState<PaymentMethod>("cash");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [createdId, setCreatedId] = useState<string | null>(null);

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold">{t("rider.title")}</h1>
      <div className="mt-6 max-w-2xl card p-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const ride = createRide({
              city,
              pickup,
              dropoff,
              offerDzd: offer,
              payment,
              name,
              phone,
              notes
            });
            setCreatedId(ride.id);
          }}
          className="grid gap-4"
        >
          <label className="grid gap-2">
            <span className="text-sm">{t("rider.city")}</span>
            <select
              className="border rounded-lg px-3 py-2"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            >
              {cities.map((c) => (
                <option key={c.value} value={c.value}>
                  {t(c.labelKey as any)}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-2">
            <span className="text-sm">{t("rider.pickup")}</span>
            <input
              className="border rounded-lg px-3 py-2"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              required
            />
          </label>
          <label className="grid gap-2">
            <span className="text-sm">{t("rider.dropoff")}</span>
            <input
              className="border rounded-lg px-3 py-2"
              value={dropoff}
              onChange={(e) => setDropoff(e.target.value)}
              required
            />
          </label>
          <label className="grid gap-2">
            <span className="text-sm">{t("rider.offer")}</span>
            <input
              type="number"
              min={100}
              step={50}
              className="border rounded-lg px-3 py-2"
              value={offer}
              onChange={(e) => setOffer(parseInt(e.target.value || "0", 10))}
              required
            />
          </label>
          <label className="grid gap-2">
            <span className="text-sm">{t("rider.payment")}</span>
            <div className="flex gap-3">
              <label className="inline-flex gap-2 items-center">
                <input
                  type="radio"
                  name="payment"
                  checked={payment === "cash"}
                  onChange={() => setPayment("cash")}
                />
                <span>{t("rider.payment.cash")}</span>
              </label>
              <label className="inline-flex gap-2 items-center">
                <input
                  type="radio"
                  name="payment"
                  checked={payment === "card"}
                  onChange={() => setPayment("card")}
                />
                <span>{t("rider.payment.card")}</span>
              </label>
            </div>
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="grid gap-2">
              <span className="text-sm">{t("rider.name")}</span>
              <input
                className="border rounded-lg px-3 py-2"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>
            <label className="grid gap-2">
              <span className="text-sm">{t("rider.phone")}</span>
              <input
                className="border rounded-lg px-3 py-2"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </label>
          </div>
          <label className="grid gap-2">
            <span className="text-sm">{t("rider.notes")}</span>
            <textarea
              className="border rounded-lg px-3 py-2"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </label>
          <div className="flex gap-3">
            <button
              className="bg-primary-600 hover:bg-primary-700 text-white rounded-lg px-4 py-2"
              type="submit"
            >
              {t("rider.submit")}
            </button>
            <Link
              className="border rounded-lg px-4 py-2"
              href="/driver/board"
            >
              {t("nav.driver")}
            </Link>
          </div>
        </form>
        {createdId && (
          <div className="mt-6 p-4 border rounded-lg bg-emerald-50 text-emerald-800">
            <p className="font-medium">{t("rider.success")}</p>
            <p className="mt-1 font-mono">{createdId}</p>
            <p className="mt-2 text-sm">
              <Link className="text-primary-700 underline" href={`/rides/${createdId}`}>
                Ouvrir la demande
              </Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

