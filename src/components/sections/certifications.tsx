"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { portfolioContent, type CertificationItem } from "@/data/content";
import { Container } from "@/components/ui/container";
import {
  ShieldCheck,
  Calendar,
  Hash,
  ExternalLink,
  Eye,
  X,
  Award,
} from "lucide-react";

function CertificateTicketCard({
  item,
  onPreview,
}: {
  item: CertificationItem;
  onPreview?: (item: CertificationItem) => void;
}) {
  return (
    <div className="group relative rounded-2xl bg-[#070C1A] border-2 border-[#5CE1FF]/25 hover:border-cobalt transition-all duration-300 shadow-md hover:shadow-cobalt hover:-translate-y-1 flex flex-col justify-between overflow-hidden">
      {/* Subtle Holographic Hover Sheen */}
      <div
        className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#5CE1FF]/5 to-volt-lime/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
        aria-hidden="true"
      />

      {/* Perforated Ticket Notches */}
      <div
        className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#0F1217] dark:bg-[#070C1A] border-r-2 border-[#5CE1FF]/30 z-10"
        aria-hidden="true"
      />
      <div
        className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#0F1217] dark:bg-[#070C1A] border-l-2 border-[#5CE1FF]/30 z-10"
        aria-hidden="true"
      />

      {/* Ticket Top: Header, Title, Issuer & Optional Certificate Preview */}
      <div className="p-6 sm:p-7 relative z-10">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#5CE1FF]/15">
          <span className="font-mono text-[11px] text-volt-lime font-bold uppercase">
            {item.number} {"//"} {item.badge ?? "TICKET"}
          </span>
          <div className="p-1.5 rounded-lg bg-cobalt/20 text-[#5CE1FF]">
            {item.image ? (
              <Award className="w-4 h-4" />
            ) : (
              <ShieldCheck className="w-4 h-4" />
            )}
          </div>
        </div>

        {item.image && (
          <button
            type="button"
            onClick={() => onPreview?.(item)}
            className="relative w-full aspect-[4/3] mb-5 rounded-xl overflow-hidden border border-[#5CE1FF]/20 bg-[#0B1224] group/img focus:outline-none focus:ring-2 focus:ring-cobalt cursor-pointer"
            aria-label={`Preview certificate: ${item.title}`}
          >
            <Image
              src={item.image}
              alt={`${item.title} — ${item.issuer}`}
              fill
              className="object-contain p-1.5 transition-transform duration-500 group-hover/img:scale-[1.02]"
              sizes="(max-width: 768px) 100vw, 540px"
            />
            <div className="absolute inset-0 bg-[#070C1A]/60 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cobalt text-white font-mono text-xs font-semibold shadow-md">
                <Eye className="w-3.5 h-3.5" />
                <span>Inspect Certificate</span>
              </span>
            </div>
          </button>
        )}

        <h3 className="font-display font-bold text-lg sm:text-xl text-white mb-2 leading-snug group-hover:text-volt-lime transition-colors">
          {item.title}
        </h3>
        <div className="font-mono text-xs text-[#5CE1FF]">{item.issuer}</div>
      </div>

      {/* Perforated Separator Line */}
      <div
        className="w-full border-b border-dashed border-[#5CE1FF]/30 my-1"
        aria-hidden="true"
      />

      {/* Ticket Bottom: Issue Date, ID & Actions */}
      <div className="p-6 sm:p-7 pt-4 bg-[#0F1217]/60 relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#8B949E] mb-3">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#5CE1FF]" />
            {item.issueDate}
            {item.expiryDate ? ` · Exp ${item.expiryDate}` : ""}
          </span>
          {item.credentialId && (
            <span className="flex items-center gap-1 font-mono text-[11px] text-volt-lime break-all">
              <Hash className="w-3 h-3 shrink-0" />
              {item.credentialId}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {item.image && (
            <button
              type="button"
              onClick={() => onPreview?.(item)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cobalt hover:bg-cobalt-hover text-white font-mono text-xs font-semibold transition-all shadow-sm cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>View Certificate</span>
            </button>
          )}

          {item.verificationUrl ? (
            <a
              href={item.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#070C1A] hover:bg-white/5 border border-[#5CE1FF]/30 text-white font-mono text-xs font-semibold transition-all"
            >
              <span>Verify Credential</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ) : (
            !item.image && (
              <div className="font-mono text-[10px] text-[#8B949E] uppercase tracking-wider">
                {"// ACCREDITED RECORD"}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

export function Certifications() {
  const { certifications } = portfolioContent;
  const [selectedCertificate, setSelectedCertificate] =
    useState<CertificationItem | null>(null);

  const visualCertificates = certifications.items.filter((item) => item.image);
  const recordCertificates = certifications.items.filter((item) => !item.image);

  useEffect(() => {
    if (!selectedCertificate) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCertificate(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCertificate]);

  return (
    <section
      id="certifications"
      className="relative py-20 sm:py-28 bg-[#0F1217] text-white dark:bg-[#070C1A] dark:text-white transition-colors overflow-hidden"
    >
      <Container>
        {/* Section Mono Label */}
        <div className="font-mono text-xs uppercase tracking-widest text-[#5CE1FF] mb-3 flex items-center gap-2">
          <span className="inline-block w-2 h-2 bg-volt-lime rounded-full" />
          <span>{certifications.sectionTag}</span>
        </div>

        {/* Section Heading */}
        <div className="mb-14">
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.1] text-white">
            <span>{certifications.title} </span>
            <span className="text-[#8B949E] font-normal">
              {certifications.tagline}
            </span>
          </h2>
        </div>

        {/* Featured Certificate Cards with Visual Previews */}
        {visualCertificates.length > 0 && (
          <div
            className={`grid grid-cols-1 md:grid-cols-2 ${
              visualCertificates.length === 3 ? "lg:grid-cols-3" : ""
            } gap-6 sm:gap-8 mb-8`}
          >
            {visualCertificates.map((item) => (
              <CertificateTicketCard
                key={item.id}
                item={item}
                onPreview={setSelectedCertificate}
              />
            ))}
          </div>
        )}

        {/* Credential Ticket Cards */}
        {recordCertificates.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {recordCertificates.map((item) => (
              <CertificateTicketCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </Container>

      {/* Lightbox Modal for Full Certificate View */}
      {selectedCertificate?.image && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          onClick={() => setSelectedCertificate(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-2xl bg-[#070C1A] border-2 border-[#5CE1FF]/35 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-[#5CE1FF]/20 bg-[#0F1217]">
              <div>
                <div className="font-mono text-[11px] text-volt-lime font-bold uppercase mb-1">
                  {selectedCertificate.number} {"//"}{" "}
                  {selectedCertificate.badge ?? "CERTIFICATE"}
                </div>
                <h3
                  id="certificate-modal-title"
                  className="font-display font-bold text-lg sm:text-xl text-white"
                >
                  {selectedCertificate.title}
                </h3>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 font-mono text-xs text-[#8B949E]">
                  <span className="text-[#5CE1FF]">
                    {selectedCertificate.issuer}
                  </span>
                  <span>Issued {selectedCertificate.issueDate}</span>
                  {selectedCertificate.expiryDate && (
                    <span>Expires {selectedCertificate.expiryDate}</span>
                  )}
                  {selectedCertificate.credentialId && (
                    <span className="text-volt-lime">
                      ID: {selectedCertificate.credentialId}
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCertificate(null)}
                className="p-2 rounded-lg bg-[#070C1A] border border-[#5CE1FF]/25 text-[#8B949E] hover:text-white hover:border-[#5CE1FF] transition-colors cursor-pointer"
                aria-label="Close certificate preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Certificate Image */}
            <div className="relative w-full aspect-[4/3] bg-[#0B1224] p-3 sm:p-5">
              <Image
                src={selectedCertificate.image}
                alt={`${selectedCertificate.title} — ${selectedCertificate.issuer}`}
                fill
                className="object-contain p-2 sm:p-4"
                sizes="(max-width: 1024px) 100vw, 896px"
                priority
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
