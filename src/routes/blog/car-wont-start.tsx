import { seoMeta, canonical, OG_IMAGES } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Prose, InlineFigure } from "@/components/layout/PageParts";
import inlineImg from "@/assets/jobs/mpg-recovery-night-collection-car-park.webp";
import { ContextualCta } from "@/components/cta/Cta";
import { FaqList, faqSchema, type FaqItem } from "@/components/sections/Faq";
import { PostByline, MorePosts } from "@/components/sections/BlogParts";
import { ContactSection } from "@/components/sections/ContactSection";
import { breadcrumbSchema } from "@/components/layout/Breadcrumbs";
import { articleSchema } from "@/lib/schema";
import { getPost, postPath } from "@/content/posts";
import { waMessages } from "@/config/site";

const post = getPost("car-wont-start");
const path = postPath(post.slug);
const title = "Car Won't Start? What to Check First | MPG Recovery";
const description =
  "Clicking, slow cranking or nothing at all? What each sign usually means, the checks you can make safely, and when it's time to call for recovery.";

const faqs: FaqItem[] = [
  {
    q: "Why does my car click but not start?",
    a: "A fast clicking noise usually means the battery has enough charge to work the starter's solenoid but not enough to turn the engine, so a jump start normally sorts it. A single loud click with nothing after it points more towards the starter motor or a poor connection to it, and a jump start often makes no difference.",
  },
  {
    q: "Can a battery go flat from the car not being used?",
    a: "Yes. A modern car draws a small amount of power even when it is locked, for the alarm, the central locking and the electronics that wake it up. Left for a couple of weeks, especially with an older battery or in cold weather, that is enough to stop it starting.",
  },
  {
    q: "How long should I drive after a jump start?",
    a: "Give it a proper run rather than a trip round the corner, ideally half an hour or more without stopping the engine. Then get the battery tested. A battery that went flat once without an obvious reason is likely to do it again.",
  },
  {
    q: "Should I keep trying to start it?",
    a: "No. Turn it over for no more than about ten seconds at a time and leave a pause between goes. After three or four attempts, stop. Each try takes more out of the battery, and repeated cranking can overheat the starter motor.",
  },
];

export const Route = createFileRoute("/blog/car-wont-start")({
  head: () => ({
    meta: seoMeta({
      title,
      description,
      path,
      type: "article",
      image: OG_IMAGES.recovery,
    }),
    links: canonical(path),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          articleSchema({
            headline: post.title,
            description,
            path,
            image: OG_IMAGES.recovery,
            published: post.published,
            updated: post.updated,
          }),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbSchema([
            { name: "Advice", path: "/blog" },
            { name: post.title, path },
          ]),
        ),
      },
      { type: "application/ld+json", children: JSON.stringify(faqSchema(faqs)) },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero
        image={{ src: post.image.src, alt: post.image.alt }}
        eyebrow="Advice"
        title="Car Won't Start? What to Check Before You Call for Help"
        intro="The noise the car makes when you turn the key tells you most of what you need to know. Here is how to read it, and what you can safely try yourself."
        crumbs={[{ label: "Advice", to: "/blog" }, { label: "Car won't start" }]}
        ctaLabel="WhatsApp us now"
        ctaMessage={waMessages.breakdown}
      />

      <Prose>
        <section>
          <PostByline post={post} />
          <p>
            A car that will not start is rarely a mystery for long. Before you ring anyone,
            listen to what happens when you turn the key or press the start button, and look
            at the dashboard. Almost every non-start falls into one of five patterns, and
            each one points somewhere different.
          </p>
          <p>
            One thing first. If you have stopped somewhere you should not be standing, on a
            red route, in a live lane or on a fast road, deal with that before anything else.
            Hazard lights on, get yourself somewhere safe, and leave the diagnosis to
            whoever comes out.
          </p>
        </section>

        <section>
          <h2>Nothing at all: no sound, no dashboard lights</h2>
          <p>
            Turn the key and nothing happens. No clicks, no warning lights, the interior
            light stays off. That is a battery with nothing left in it, or a battery that
            cannot reach the rest of the car because a terminal is loose or badly corroded.
          </p>
          <p>
            If you are comfortable doing so, open the bonnet and look at the two battery
            clamps. A clamp you can twist by hand, or white and green crust around the
            terminals, is worth mentioning when you call. Do not start pulling at cables.
          </p>
          <p>
            On a car with keyless start, a flat battery in the key fob can look the same: the
            car will not recognise the key and refuses to start, sometimes with a
            &ldquo;key not detected&rdquo; message. Most of these cars have a backup spot
            where you hold the fob so the car can read it even when its battery is dead. The
            handbook will show you where.
          </p>
        </section>

        <section>
          <h2>Rapid clicking</h2>
          <p>
            A fast tick-tick-tick when you try to start is the most common non-start of
            all. The battery has enough charge to work the solenoid on the starter motor,
            but not enough to actually turn the engine. Often the dashboard lights flicker or
            dim at the same time.
          </p>
          <p>
            This is the classic flat battery, and it is the case where a{" "}
            <Link to="/jump-start-roadside-assistance-london">jump start</Link> is most
            likely to get you going. Lights left on, a car that has sat unused for a
            fortnight, a run of short journeys or the first cold morning of the year will all
            do it.
          </p>
        </section>

        <section>
          <h2>One loud click, then nothing</h2>
          <p>
            A single solid clunk each time you turn the key, with the dashboard lights
            staying bright, is a different problem. The battery is probably fine. The power
            is getting to the starter motor and the starter is not doing its job, either
            because it has failed or because the connection to it is poor.
          </p>
          <p>
            A jump start rarely helps here. The car needs to be looked at by a garage, which
            usually means it needs to get to one on the back of a truck.
          </p>
        </section>

        <ContextualCta
          heading="Stuck with a car that won't start?"
          label="Message us on WhatsApp"
          message={waMessages.breakdown}
          event="recovery_enquiry_click"
        />

        <section>
          <h2>The engine turns over slowly</h2>
          <p>
            A slow, laboured churn that sounds like the engine is struggling through treacle
            is a weak battery. It is worst on cold mornings, because the cold cuts what the
            battery can give and thickens the oil the starter has to push against.
          </p>
          <p>
            Sometimes it catches on the third go. Do not keep trying until it does. Give it a
            few attempts of no more than about ten seconds each, with a pause between, and
            stop there. If it does start, get the battery tested soon. A battery that is
            struggling now will not get better as the weather turns.
          </p>
        </section>

        <section>
          <h2>It turns over normally but will not fire</h2>
          <p>
            The engine spins at its usual speed but never catches. The battery and starter
            are doing their jobs, so the problem is fuel, spark or security. The usual
            suspects:
          </p>
          <ul>
            <li>
              <strong>Fuel.</strong> An empty tank, or one so low that the pump is drawing
              air. Fuel gauges are not always honest near the bottom.
            </li>
            <li>
              <strong>The immobiliser.</strong> A flashing key or padlock symbol on the
              dashboard means the car has not accepted the key. If you have the spare, try
              it.
            </li>
            <li>
              <strong>A cold diesel.</strong> Wait for the glow plug light to go out after
              switching the ignition on before you try to start.
            </li>
            <li>
              <strong>Wrong fuel.</strong> If you have just filled up and suspect petrol went
              in a diesel or the other way round, stop trying to start it. On many cars even
              switching the ignition on runs the fuel pump and moves the wrong fuel further
              in.
            </li>
          </ul>
        </section>

        <InlineFigure
          src={inlineImg}
          alt="A dark Toyota estate loaded onto the MPG Recovery truck at night"
          caption="A night collection. If it cannot be started where it is, the same truck takes it."
          width={576}
          height={778}
        />

        <section>
          <h2>Simple things that catch people out</h2>
          <p>
            Before you assume the worst, run through these. Every one of them has stopped a
            perfectly healthy car from starting.
          </p>
          <ul>
            <li>An automatic not quite in Park. Try it in Neutral.</li>
            <li>
              A manual where the clutch is not pressed fully down. Many modern cars will not
              start without it.
            </li>
            <li>A keyless car where your foot is not on the brake.</li>
            <li>
              A steering lock that has jammed the key. Turn the wheel gently one way while
              you turn the key.
            </li>
            <li>A key fob with a flat battery, as above.</li>
          </ul>
        </section>

        <section>
          <h2>Hybrids and electric cars</h2>
          <p>
            Hybrids and electric cars still have an ordinary 12-volt battery that powers the
            electronics and wakes the car up. If that goes flat, the car will not switch on
            even with a fully charged main battery. Check the handbook before you jump start
            one, since some have dedicated jump points away from the 12-volt battery, and do
            not use an electric car to jump another vehicle unless the handbook says you
            can.
          </p>
          <p>
            If it needs moving, an EV should travel with all four wheels off the ground. Our{" "}
            <Link to="/ev-hybrid-recovery-london">EV and hybrid recovery</Link> page explains
            how we carry them.
          </p>
        </section>

        <section>
          <h2>When to stop and call for help</h2>
          <p>
            Call for recovery if any of these is true: a jump start has not worked or the
            car dies again soon after; you hear a single clunk from the starter; the engine
            turns over but will not fire and it is not something on the list above; you
            smell fuel or burning, or see smoke; or the car is somewhere it cannot safely
            stay.
          </p>
          <p>
            MPG Recovery is on call 24 hours a day, seven days a week, across London. Quotes
            are free and the price is agreed before we set off. We try a jump start first if
            it looks like the battery, and if the car cannot be relied on, the same truck
            takes it to your garage, your home or wherever you want it. See{" "}
            <Link to="/breakdown-recovery-london">breakdown recovery in London</Link> for
            how that works.
          </p>
          <p>
            If you are in an{" "}
            <Link to="/underground-car-park-recovery-london">underground car park</Link>,
            tell us the level and any height limit posted at the entrance. It decides how we
            reach you.
          </p>
        </section>

        <section>
          <h2>Once it starts</h2>
          <p>
            Drive it for a proper run, half an hour or more, rather than straight home and
            off. Then have the battery tested. Most garages can do it in a few minutes, and a
            battery that has gone flat once without an obvious reason tends to do it again,
            usually at a worse time.
          </p>
        </section>

        <section>
          <h2>Questions people ask us</h2>
          <div className="mt-4">
            <FaqList items={faqs} />
          </div>
        </section>
      </Prose>

      <MorePosts current={post.slug} />

      <ContactSection />
    </>
  );
}
