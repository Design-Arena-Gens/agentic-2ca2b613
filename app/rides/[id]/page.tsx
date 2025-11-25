"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { getRide, listRides, updateProposalStatus, type Proposal } from "@/lib/storage";
import { formatDzd } from "@/lib/format";
import { useTranslations } from "@/components/i18n/useTranslations";

export default function RideDetailPage({ params }: { params: { id: string } }) {
  const t = useTranslations();
  const { id } = params;
  const [refresh, setRefresh] = useState(0);
  const [notFound, setNotFound] = useState(false);

  const ride = useMemo(() => getRide(id), [id, refresh]);

  useEffect(() => {
    setNotFound(!getRide(id));
    const int = setInterval(() => setRefresh((x) => x + 1), 1500);
    return () => clearInterval(int);
  }, [id]);

  if (notFound || !ride) {
    return (
      <div className="container mx-auto px-4 py-10">
        <Link className="text-sm underline" href="/">{t("ride.back")}</Link>
        <p className="mt-4">Ride not found.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <Link className="text-sm underline" href="/">{t("ride.back")}</Link>
      <h1 className="mt-3 text-2xl font-semibold">{t("ride.detail")}</h1>
      <div className="mt-4 card p-5">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <p className="font-medium">{ride.pickup} ? {ride.dropoff}</p>
            <p className="text-sm text-slate-600">{ride.city} ? {new Date(ride.createdAt).toLocaleString()}</p>
            <p className="text-sm mt-1">Offre: <span className="font-medium">{formatDzd(ride.offerDzd)}</span> ? {ride.payment.toUpperCase()}</p>
            <p className="text-sm">Client: {ride.name} ({ride.phone})</p>
            {ride.notes && <p className="text-sm text-slate-700 mt-2">?{ride.notes}?</p>}
            <span className={`inline-block mt-3 text-xs px-2 py-1 rounded ${
              ride.status === "open" ? "bg-slate-100 text-slate-700"
              : ride.status === "matched" ? "bg-emerald-100 text-emerald-700"
              : "bg-rose-100 text-rose-700"
            }`}>
              {ride.status}
            </span>
          </div>
          <div>
            <p className="font-medium">Propositions</p>
            <ul className="mt-2 grid gap-2">
              {ride.proposals.length === 0 && (
                <li className="text-sm text-slate-600">Aucune proposition pour le moment.</li>
              )}
              {ride.proposals.map((p) => (
                <ProposalRow key={p.id} rideId={ride.id} proposal={p} onChange={() => setRefresh((x) => x + 1)} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProposalRow({ rideId, proposal, onChange }: { rideId: string; proposal: Proposal; onChange: () => void }) {
  return (
    <li className="flex items-center justify-between border rounded-lg px-3 py-2">
      <div>
        <p className="font-medium">{proposal.driverName} ? {formatDzd(proposal.offerDzd)}</p>
        {proposal.message && <p className="text-sm text-slate-600">{proposal.message}</p>}
      </div>
      <div className="flex items-center gap-2">
        <span
          className={`text-xs px-2 py-1 rounded ${
            proposal.status === "accepted"
              ? "bg-emerald-100 text-emerald-700"
              : proposal.status === "rejected"
              ? "bg-rose-100 text-rose-700"
              : "bg-slate-100 text-slate-700"
          }`}
        >
          {proposal.status}
        </span>
        {proposal.status === "pending" && (
          <>
            <button
              className="px-2 py-1 rounded border hover:bg-slate-50 text-xs"
              onClick={() => {
                updateProposalStatus(rideId, proposal.id, "accepted");
                onChange();
              }}
            >
              Accepter
            </button>
            <button
              className="px-2 py-1 rounded border hover:bg-slate-50 text-xs"
              onClick={() => {
                updateProposalStatus(rideId, proposal.id, "rejected");
                onChange();
              }}
            >
              Rejeter
            </button>
          </>
        )}
      </div>
    </li>
  );
}

