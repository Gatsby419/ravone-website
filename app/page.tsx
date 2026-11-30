import type { Metadata } from "next";
import FingolChat from "./components/FingolChat";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "RaVone | Websites, Apps & AI Training",
  description:
    "RaVone creates thoughtful websites and apps, and offers practical AI training with friendly, human support.",
};

const services = [
  {
    number: "01",
    label: "Websites",
    title: "Website development",
    description:
      "A clear, fast, and memorable website that makes it easy for the right people to choose you.",
    color: "softBlue",
  },
  {
    number: "02",
    label: "Apps",
    title: "Apps & digital products",
    description:
      "Useful mobile and web apps, shaped around the people who will use them every day.",
    color: "skyBlue",
  },
  {
    number: "03",
    label: "AI training",
    title: "Practical AI training",
    description:
      "People-first training that helps you work smarter and use new tools with confidence.",
    color: "lilac",
  },
];

const questions = [
  {
    question: "What kind of projects do you take on?",
    answer:
      "Websites, web and mobile apps, and practical AI training for individuals and teams. Get in touch with your idea and we can work out the right next step.",
  },
  {
    question: "How do we get started?",
    answer:
      "Send a short note about what you need. We can talk through your goals, audience, timing, and budget before agreeing on a clear scope.",
  },
  {
    question: "Can you help after a website or app launches?",
    answer:
      "Yes. Ongoing improvements, updates, and support can be discussed as part of your project or as a separate engagement.",
  },
  {
    question: "Is AI training suitable for beginners?",
    answer:
      "Absolutely. Training can start with the fundamentals and be tailored to the experience, tools, and day-to-day work of your group.",
  },
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className={styles.arrowIcon}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path
        d="M4.5 15.5 15 5M5 5h10v10"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" fill="none">
      <path
        d="M20 3.5 23.8 16l12.7 4-12.7 4L20 36.5 16.2 24 3.5 20l12.7-4L20 3.5Z"
        fill="currentColor"
      />
      <circle cx="32.5" cy="8" r="2.5" fill="currentColor" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path
        d="m4 10.5 4 4 8-9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function RaVonePage() {
  return (
    <div className={styles.site}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a className={styles.brand} href="#home" aria-label="RaVone home">
            <span className={styles.brandMark} aria-hidden="true">
              R
            </span>
            <span>RaVone</span>
          </a>
          <nav className={styles.mainNav} aria-label="Main navigation">
            <a href="#services">Our services</a>
            <a href="#approach">Our approach</a>
            <a href="#support">Customer service</a>
          </nav>
          <a className={`${styles.button} ${styles.buttonSmall} ${styles.buttonDark}`} href="#contact">
            Let&apos;s talk <ArrowIcon />
          </a>
        </div>
      </header>

      <main id="home">
        <section className={`${styles.hero} ${styles.wrap}`}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} />
              A digital partner for what&apos;s next
            </p>
            <h1>
              Good ideas
              <br />
              deserve to
              <br />
              <span className={styles.headlineHighlight}>go further.</span>
            </h1>
            <p className={styles.heroIntro}>
              We build websites and apps that are clear, useful, and easy to use. We also offer practical AI training that helps you work smarter and feel confident with new tools.
             
            </p>
            <div className={styles.heroActions}>
              <a className={`${styles.button} ${styles.buttonPrimary}`} href="#services">
                Explore what we do <ArrowIcon />
              </a>
              <a className={styles.textLink} href="#contact">
                Tell us what you&apos;re working on
              </a>
            </div>
            <div className={styles.heroNote}>
              <span className={styles.noteCheck}>
                <CheckIcon />
              </span>
              <span>Thoughtful work. Friendly support. No tech overwhelm.</span>
            </div>
          </div>

          <div
            className={styles.heroArt}
            role="img"
            aria-label="A preview of a digital project, from first thought to launch day"
          >
            <div className={styles.artSun} />
            <div className={`${styles.artSpark} ${styles.artSparkOne}`}>
              <SparkIcon />
            </div>
            <div className={`${styles.artSpark} ${styles.artSparkTwo}`}>
              <SparkIcon />
            </div>
            <div className={styles.projectWindow}>
              <div className={styles.windowTop}>
                <div className={styles.windowDots} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <span>your-next-idea.com</span>
                <span className={styles.windowMenu} aria-hidden="true">
                  •••
                </span>
              </div>
              <div className={styles.windowBody}>
                <div className={styles.mockLogo}>
                  <span />
                  <span />
                </div>
                <div className={styles.mockContent}>
                  <div className={styles.mockKicker}>MADE FOR PEOPLE</div>
                  <div className={styles.mockTitle}>
                    A little more
                    <br />
                    <span>you.</span>
                  </div>
                  <div className={`${styles.mockLine} ${styles.mockLineWide}`} />
                  <div className={styles.mockLine} />
                  <div className={styles.mockButton}>Let&apos;s get started</div>
                </div>
                <div className={styles.mockOrbit}>
                  <div className={styles.orbitInner}>
                    <span>IDEA</span>
                    <strong>→</strong>
                    <span>REALITY</span>
                  </div>
                  <span className={styles.orbitStar}>✳</span>
                </div>
              </div>
              <div className={styles.windowCaption}>
                <span className={styles.captionDot} />
                <span>Built around your next big idea</span>
                <span className={styles.captionArrow}>↗</span>
              </div>
            </div>
            <div className={styles.floatingNote}>
              <span className={styles.floatingIcon}>
                <SparkIcon />
              </span>
              <span>
                <strong>From first thought</strong>
                <small>to launch day</small>
              </span>
            </div>
          </div>
          <a className={styles.scrollCue} href="#services">
            Scroll to explore <span aria-hidden="true">↓</span>
          </a>
        </section>

        <section className={`${styles.servicesSection} ${styles.sectionPad}`} id="services">
          <div className={styles.wrap}>
            <div className={styles.sectionHeading}>
              <div>
                <p className={styles.eyebrow}>HOW CAN WE HELP?</p>
                <h2>
                  Your next step
                  <br />
                  starts right here.
                </h2>
              </div>
              <p className={styles.sectionIntro}>
                Whether you&apos;re starting fresh or ready to make things
                better, let&apos;s find the right way forward.
              </p>
            </div>
            <div className={styles.servicesGrid}>
              {services.map((service) => (
                <a
                  className={`${styles.serviceCard} ${styles[service.color]}`}
                  href="#contact"
                  key={service.number}
                >
                  <div className={styles.serviceCardTop}>
                    <span className={styles.serviceNumber}>{service.number}</span>
                    <span className={styles.serviceLabel}>{service.label}</span>
                  </div>
                  <div className={styles.serviceCardBottom}>
                    <div>
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>
                    </div>
                    <span className={styles.roundArrow}>
                      <ArrowIcon />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.approachSection} ${styles.sectionPad}`} id="approach">
          <div className={`${styles.wrap} ${styles.approachGrid}`}>
            <div className={styles.approachVisual} aria-hidden="true">
              <div className={`${styles.approachCircle} ${styles.approachOuter}`} />
              <div className={`${styles.approachCircle} ${styles.approachMiddle}`} />
              <div className={`${styles.approachCircle} ${styles.approachInner}`}>
                <SparkIcon />
                <span>
                  Bringing your ideas
                  <br />
                  to life.
                </span>
              </div>
              <span className={`${styles.approachTag} ${styles.approachTagTop}`}>
                A clear plan
              </span>
              <span className={`${styles.approachTag} ${styles.approachTagBottom}`}>
                Built together
              </span>
            </div>
            <div className={styles.approachCopy}>
              <p className={styles.eyebrow}>A BETTER WAY TO BUILD</p>
              <h2>
                Technology should
                <br />
                make life <span>easier.</span>
              </h2>
              <p className={styles.approachDescription}>
                You don&apos;t need a one-size-fits-all solution.
                You need someone who listens, makes a thoughtful plan, and
                builds something useful with you.
              </p>
              <ul className={styles.approachPoints}>
                <li>
                  <span><CheckIcon /></span>
                  Honest, straightforward communication
                </li>
                <li>
                  <span><CheckIcon /></span>
                  Solutions shaped around your goals
                </li>
                <li>
                  <span><CheckIcon /></span>
                  Support that continues beyond launch
                </li>
              </ul>
              <a className={`${styles.textLink} ${styles.textLinkDark}`} href="#contact">
                Get to know how I work <ArrowIcon />
              </a>
            </div>
          </div>
        </section>

        <section className={`${styles.processSection} ${styles.sectionPad}`}>
          <div className={styles.wrap}>
            <div className={styles.processHeading}>
              <p className={styles.eyebrow}>SIMPLE FROM THE START</p>
              <h2>Big things, made one step at a time.</h2>
              <p>
                A collaborative process that keeps you in the loop and the
                project moving forward.
              </p>
            </div>
            <div className={styles.stepsGrid}>
              <article className={styles.stepCard}>
                <span className={styles.stepNumber}>01</span>
                <div className={`${styles.stepIcon} ${styles.stepPeach}`}>01</div>
                <h3>We start with a conversation</h3>
                <p>
                  Tell me where you want to go. I&apos;ll listen, ask the right
                  questions, and understand what matters to you.
                </p>
              </article>
              <article className={styles.stepCard}>
                <span className={styles.stepNumber}>02</span>
                <div className={`${styles.stepIcon} ${styles.stepYellow}`}>02</div>
                <h3>We make a clear plan</h3>
                <p>
                  Together, we shape the scope, schedule, and next steps before
                  any work begins.
                </p>
              </article>
              <article className={styles.stepCard}>
                <span className={styles.stepNumber}>03</span>
                <div className={`${styles.stepIcon} ${styles.stepBlue}`}>03</div>
                <h3>We build and make it better</h3>
                <p>
                  We bring the plan to life, share progress along the way, and
                  help you feel ready for what comes next.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className={`${styles.supportSection} ${styles.sectionPad}`} id="support">
          <div className={`${styles.wrap} ${styles.supportGrid}`}>
            <div className={styles.supportIntro}>
              <p className={styles.eyebrow}>HERE WHEN YOU NEED A HAND</p>
              <h2>
                Real help,
                <br />
                from a real person.
              </h2>
              <p>
                Have a question, need a little guidance, or want to check in
                about a project? I&apos;m happy to help.
              </p>
              <a
                className={`${styles.button} ${styles.buttonLight}`}
                href="mailto:jamesonuoha17@gmail.com?subject=Hello%20RaVone"
              >
                Contact customer service <ArrowIcon />
              </a>
              <div className={styles.supportContact}>
                <a href="mailto:jamesonuoha17@gmail.com">
                  jamesonuoha17@gmail.com
                </a>
                <a href="tel:09016854972">09016854972</a>
              </div>
            </div>
            <div className={styles.faqPanel}>
              <p className={styles.faqHeading}>A few helpful answers</p>
              {questions.map((item) => (
                <details className={styles.faqItem} key={item.question}>
                  <summary>
                    <span>{item.question}</span>
                    <span className={styles.faqToggle} aria-hidden="true" />
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
              <p className={styles.faqMore}>
                Still wondering about something?{" "}
                <a href="mailto:jamesonuoha17@gmail.com?subject=Question%20for%20RaVone">
                  Just ask me <ArrowIcon />
                </a>
              </p>
            </div>
          </div>
        </section>

        <section className={`${styles.contactSection} ${styles.sectionPad}`} id="contact">
          <div className={`${styles.wrap} ${styles.contactInner}`}>
            <div className={styles.contactSpark} aria-hidden="true">
              <SparkIcon />
            </div>
            <p className={styles.eyebrow}>YOUR IDEA HAS A NEXT STEP</p>
            <h2>
              Let&apos;s make
              <br />
              <span>something great.</span>
            </h2>
            <p className={styles.contactDescription}>
              Share what you&apos;re dreaming up. No pressure, no complicated
              forms — just a real conversation about what could work for you.
            </p>
            <div className={styles.contactActions}>
              <a
                className={`${styles.button} ${styles.buttonDark}`}
                href="mailto:jamesonuoha17@gmail.com?subject=Let%27s%20work%20together"
              >
                Email RaVone <ArrowIcon />
              </a>
              <a className={styles.contactPhone} href="tel:09016854972">
                or call 09016854972
              </a>
            </div>
            <div className={`${styles.contactDecoration} ${styles.decorationOne}`} />
            <div className={`${styles.contactDecoration} ${styles.decorationTwo}`} />
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={`${styles.footerMain} ${styles.wrap}`}>
          <a className={`${styles.brand} ${styles.footerBrand}`} href="#home" aria-label="RaVone home">
            <span className={styles.brandMark} aria-hidden="true">R</span>
            <span>RaVone</span>
          </a>
          <p>Thoughtful digital work for what&apos;s next.</p>
          <nav className={styles.footerLinks} aria-label="Footer navigation">
            <a href="#services">Services</a>
            <a href="#support">Customer service</a>
            <a href="mailto:jamesonuoha17@gmail.com">Email</a>
          </nav>
        </div>
        <div className={`${styles.footerBottom} ${styles.wrap}`}>
          <span>© RaVone. All rights reserved.</span>
          <span>Made with care, for people.</span>
        </div>
      </footer>
      <FingolChat />
    </div>
  );
}
