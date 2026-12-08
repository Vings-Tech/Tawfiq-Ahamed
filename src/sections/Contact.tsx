import { motion } from 'motion/react';
import { Linkedin, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_DATA } from '@/src/data/portfolio';
import { SectionHeading } from '@/src/components/SectionHeading';
import { ContactCard } from '@/src/components/ContactCard';

export function Contact() {
  const { email, phone, whatsapp, location, linkedinUrl } = CONTACT_DATA.config;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          id="contact-heading"
          heading={CONTACT_DATA.heading}
          subtitle={CONTACT_DATA.supportingText}
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid gap-5 sm:grid-cols-2"
        >
          <ContactCard
            icon={Phone}
            label="Phone"
            value={phone.display}
            href={phone.href}
            actionLabel="Call directly"
          />

          <ContactCard
            icon={MessageCircle}
            label="WhatsApp"
            value={whatsapp.display}
            href={whatsapp.href}
            external
            actionLabel="Message on WhatsApp"
          />

          <ContactCard
            icon={Mail}
            label="Email"
            value={email.verifiedAddress ?? 'Pending Verification'}
            description={
              email.verifiedAddress ? undefined : email.pendingNote
            }
            href={
              email.verifiedAddress
                ? `mailto:${email.verifiedAddress}`
                : undefined
            }
            actionLabel={email.verifiedAddress ? 'Send email' : undefined}
          />

          <ContactCard
            icon={MapPin}
            label="Location"
            value={location.full}
            description="Residence Visa valid until 2028"
          />

          {linkedinUrl && (
            <div className="sm:col-span-2">
              <ContactCard
                icon={Linkedin}
                label="LinkedIn"
                value="Connect on LinkedIn"
                href={linkedinUrl}
                external
                actionLabel="View profile"
              />
            </div>
          )}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mt-10 border-t border-subtle pt-8 text-center font-display text-base font-medium text-muted sm:text-lg"
        >
          {CONTACT_DATA.closingStatement}
        </motion.p>
      </div>
    </section>
  );
}
