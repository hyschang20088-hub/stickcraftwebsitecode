const roles = [
  "School / educator",
  "Partner organization",
  "Maker / contributor",
  "Donor / supporter",
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-16 px-6"
      style={{ background: "#FFFBEB" }}
    >
      <div className="max-w-6xl mx-auto">
        <p className="text-xs font-bold font-display tracking-widest uppercase text-neutral-400 text-center mb-5">
          Get involved
        </p>
        <h2 className="text-3xl font-display font-bold text-neutral-900 text-center mb-3">
          Work with us
        </h2>
        <p className="text-base text-neutral-500 text-center mb-8">
          Whether you&apos;re a school, NGO, maker, or donor — we&apos;d love
          to hear from you.
        </p>

        <form action="https://formspree.io/f/maqlzkkw" method="POST" className="max-w-[500px] mx-auto flex flex-col gap-4">
          <input
            type="text"
            name="name"
            placeholder="Your name"
            className="w-full text-sm px-4 py-3 border-2 border-neutral-200 rounded-2xl bg-white text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-yellow-300"
          />
          <input
            type="email"
            name="email"
            placeholder="Email address"
            className="w-full text-sm px-4 py-3 border-2 border-neutral-200 rounded-2xl bg-white text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-yellow-300"
          />
          <select
            name="role"
            defaultValue=""
            className="w-full text-sm px-4 py-3 border-2 border-neutral-200 rounded-2xl bg-white text-neutral-900 focus:outline-none focus:ring-2 focus:ring-yellow-300"
          >
            <option value="" disabled>
              I&apos;m interested as a...
            </option>
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
          <textarea
            name="message"
            placeholder="Tell us about yourself or your organization..."
            rows={4}
            className="w-full text-sm px-4 py-3 border-2 border-neutral-200 rounded-2xl bg-white text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-yellow-300 resize-none"
          />
          <button
            type="submit"
            className="w-full text-sm font-bold font-display py-3.5 rounded-full transition-opacity hover:opacity-85"
            style={{ background: "#F5C800", color: "#5a4000" }}
          >
            Send message
          </button>
        </form>
      </div>
    </section>
  );
}
