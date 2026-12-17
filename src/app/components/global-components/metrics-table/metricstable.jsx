// "How Do We Measure AI SEO Results?" section: a peach rounded box with a
// heading, intro, a 2-column bordered table (label | description) and
// short notes underneath.
//
// All text can be changed through props; the defaults are the
// AI SEO services page content.

const defaultRows = [
  { metric: "Brand mentions", review: "How often your brand appears in tracked AI answers" },
  { metric: "Citations", review: "Which pages AI platforms reference" },
  { metric: "Competitor visibility", review: "Which rivals appear for the same questions" },
  { metric: "Organic traffic", review: "Google search clicks and website visits" },
  { metric: "AI referrals", review: "Visits from identifiable AI platforms" },
  { metric: "Conversions", review: "Enquiries, purchases and other tracked actions" },
];

const defaultNotes = [
  "AI attribution has limits. A buyer may find you through an AI answer and return later through Google.",
  "Where possible, we combine analytics with feedback from your sales team to better understand how customers found you.",
];

const MetricsTable = ({
  heading = "How Do We Measure AI SEO Results?",
  paragraph = "We track search visibility alongside the business metrics available in your analytics.",
  columns = ["Metric", "What we review"],
  rows = defaultRows,
  notes = defaultNotes,
  bgColor = "#FFF0E4",
}) => {
  return (
    <section className="bg-white py-12 md:py-[50px] px-4">
      <div className="max-w-7xl mx-auto">
        <div
          className="rounded-xl px-6 py-10 md:px-[38px] md:py-12"
          style={{ backgroundColor: bgColor }}
        >
          <h2
            className="text-3xl md:text-[40px] font-bold text-black mb-3 md:leading-[46px]"
            data-aos="fade-up"
          >
            {heading}
          </h2>
          {paragraph && (
            <p className="text-base text-black mb-6" data-aos="fade-up">
              {paragraph}
            </p>
          )}

          <div className="overflow-x-auto" data-aos="fade-up">
            <table className="w-full max-w-[1000px] border-separate border-spacing-0 border border-black rounded-[10px] overflow-hidden text-black">
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="w-[38%] sm:w-[25%] text-left text-base md:text-lg font-semibold px-4 md:px-7 py-3 md:py-4 border-b border-r border-black"
                  >
                    {columns[0]}
                  </th>
                  <th
                    scope="col"
                    className="text-center text-base md:text-lg font-semibold px-4 md:px-6 py-3 md:py-4 border-b border-black"
                  >
                    {columns[1]}
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, idx) => {
                  const last = idx === rows.length - 1;
                  return (
                    <tr key={row.metric}>
                      <th
                        scope="row"
                        className={`text-left font-normal text-sm md:text-base px-4 md:px-7 py-3 md:py-4 border-r border-black ${last ? "" : "border-b"}`}
                      >
                        {row.metric}
                      </th>
                      <td
                        className={`text-sm md:text-base px-4 md:px-6 py-3 md:py-4 border-black ${last ? "" : "border-b"}`}
                      >
                        {row.review}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {notes?.length > 0 && (
            <div className="mt-5 space-y-2" data-aos="fade-up">
              {notes.map((text, i) => (
                <p key={i} className="text-base text-black">
                  {text}
                </p>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default MetricsTable;
