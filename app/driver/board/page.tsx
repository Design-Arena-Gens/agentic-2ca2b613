"use client";
import { useEffect, useMemo, useState } from "react";
import { addProposal, listRides, type RideRequest } from "@/lib/storage";
import { formatDzd } from "@/lib/format";
import { useTranslations } from "@/components/i18n/useTranslations";

export default function DriverBoardPage() {
  const t = useTranslations();
  const [rides, setRides] = useState<RideRequest[]>([]);
  const [driverName, setDriverName] = useState("");
  const [offer, setOffer] = useState<number>(400);
  const [message, setMessage] = useState("");
  const [selectedRideId, setSelectedRideId] = useState<string | null>(null);

  useEffect(() => {
    setRides(listRides());
    const int = setInterval(() => setRides(listRides()), 1500);
    return () => clearInterval(int);
  }, []);

  const openRides = useMemo(() => rides.filter((r) => r.status === "open"), [rides]);

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold">{t("driver.title")}</h1>
      <div className="mt-6 grid gap-6">
        {openRides.length === 0 && (
          <p className="text-slate-600">{t("driver.empty")}</p>
        )}
        {openRides.map((r) => (
          <div key={r.id} className="card p-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="font-semibold">
                  {r.pickup} ? {r.dropoff}
                </p>
                <p className="text-sm text-slate-600">
                  {r.city} ? {new Date(r.createdAt).toLocaleString()}
                </p>
                <p className="text-sm mt-1">
                  Demande: <span className="font-medium">{formatDzd(r.offerDzd)}</span> ? {r.payment.toUpperCase()}
                </p>
                <p className="text-sm text-slate-600">
                  Client: {r.name} ({r.phone})
                </p>
              </div>
              <div className="shrink-0">
                <button
                  className="px-3 py-2 rounded-lg bg-primary-600 hover:bg-primary-700 text-white"
                  onClick={() => setSelectedRideId(selectedRideId === r.id ? null : r.id)}
                >
                  {t("driver.propose")}
                </button>
              </div>
            </div>
            {selectedRideId === r.id && (
              <div className="mt-4 grid md:grid-cols-4 gap-3">
                <input
                  className="border rounded-lg px-3 py-2"
                  placeholder={t("driver.yourName")}
                  value={driverName}
                  onChange={(e) => setDriverName(e.target.value)}
                />
                <input
                  className="border rounded-lg px-3 py-2"
                  type="number"
                  min={100}
                  step={50}
                  placeholder={t("driver.yourOffer")}
                  value={offer}
                  onChange={(e) => setOffer(parseInt(e.target.value || "0", 10))}
                />
                <input
                  className="border rounded-lg px-3 py-2"
                  placeholder={t("driver.message")}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                <button
                  className="rounded-lg px-3 py-2 border hover:bg-slate-50"
                  onClick={() => {
                    if (!driverName || offer <= 0) return;
                    addProposal(r.id, { driverName, offerDzd: offer, message });
                    setDriverName("");
                    setOffer(400);
                    setMessage("");
                    setSelectedRideId(null);
                    setRides(listRides());
                  }}
                >
                  {t("driver.send")}
                </button>
              </div>
            )}
            {r.proposals.length > 0 && (
              <div className="mt-4">
                <p className="text-sm font-medium">Propositions</p>
                <ul className="mt-2 grid gap-2">
                  {r.proposals.map((p) => (
                    <li key={p.id} className="flex items-center justify-between border rounded-lg px-3 py-2">
                      <div>
                        <p className="font-medium">
                          {p.driverName} ? {formatDzd(p.offerDzd)}
                        </p>
                        {p.message && <p className="text-sm text-slate-600">{p.message}</p>}
                      </div>
                      <span
                        className={`text-xs px-2 py-1 rounded ${
                          p.status === "accepted"
                            ? "bg-emerald-100 text-emerald-700"
                            : p.status === "rejected"
                            ? "bg-rose-100 text-rose-700"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {p.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

