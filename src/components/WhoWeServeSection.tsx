
export default function WhoWeServeSection() {
  const customerGroups = [
    "Working women and professionals",
    "Brides and women preparing for weddings",
    "Married women and homemakers",
    "Mature women",
    "Students and young girls",
  ];

  const areas = [
    {
      locality: "Old Raipur",
      mainAreas: [
        "Purani Basti", "Sadar Bazar", "Gol Bazar", "Budhapara",
        "Bajinath Para", "Brahmanpara", "Kankali Para", "Ramkund",
        "Ramsagar Para", "Moudhapara", "Nayapara", "Lakhe Nagar",
        "Katora Talab",
      ],
    },
    {
      locality: "Central Raipur",
      mainAreas: [
        "Civil Lines", "Shankar Nagar", "Pandri", "Devendra Nagar",
        "Byron Bazar", "Jaistambh Chowk", "Rajbandha Maidan",
        "Jail Road", "Station Road", "Ganjpara", "Fafadih",
        "Anupam Nagar", "Samta Colony", "Jawahar Nagar",
        "Choubey Colony", "Tagore Nagar", "Pension Bada",
      ],
    },
    {
      locality: "North Raipur",
      mainAreas: [
        "Mowa", "Mowa Bazar", "Saddu", "Khamardih", "Kachana",
        "Shankaracharya Nagar", "Avanti Vihar", "Daldal Seoni",
        "Bhanpuri", "Gondwara", "Urkura", "Siltara", "Urla",
      ],
    },
    {
      locality: "South Raipur",
      mainAreas: [
        "Pachpedi Naka", "New Rajendra Nagar", "Rajendra Nagar",
        "Amlidih", "Mahaveer Nagar", "Lalpur", "Mathpurena",
        "Deopuri", "Dunda", "Sejbahar", "Mujgahan", "Boria Kalan",
        "Boria Khurd", "DDU Nagar", "Professor Colony",
        "Shailendra Nagar", "Sunder Nagar", "Raipura",
      ],
    },
    {
      locality: "East Raipur",
      mainAreas: [
        "Bhatagaon", "Santoshi Nagar", "Tikrapara", "Changorabhata",
        "Mahadev Ghat Road", "Purena", "Kota", "Kushalpur",
        "Sarona", "Dunda", "Ring Road No. 1", "Ring Road No. 2",
      ],
    },
    {
      locality: "West Raipur",
      mainAreas: [
        "Tatibandh", "Amanaka", "Hirapur", "Kabir Nagar", "Gogaon",
        "Gudhiyari", "Kota Colony", "Shivanand Nagar",
        "Housing Board Colony", "Janta Colony", "G.E. Road",
        "Bhatagaon Road area",
      ],
    },
    {
      locality: "Outer Growth Areas and Nearby Urban Centres of Raipur",
      mainAreas: [
        "Naya Raipur (Atal Nagar)", "Mana", "Mana Camp", "Arang",
        "Abhanpur", "Birgaon", "Tilda", "Labhandih",
        "Bhatagaon outskirts", "Amapara", "Ama Seoni", "Kathadih",
        "Khamtarai", "Boriyakhurd", "Vishal Nagar", "VIP Road",
        "Vidhan Sabha Road",
      ],
    },
  ];

  return (
    <section
      id="who-we-serve"
      aria-labelledby="who-we-serve-heading"
      className="bg-white px-4 py-14 sm:px-7 sm:py-16 lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1200px]">

        {/* Main heading */}
        <div className="mx-auto mb-10 max-w-4xl text-center">
          <h2
            id="who-we-serve-heading"
            className="text-3xl font-bold leading-tight tracking-tight text-[#4d1130] sm:text-4xl"
          >
            Who Does Ritas Beauty World Serve?
          </h2>

          <div className="mx-auto mt-4 h-[3px] w-12 rounded-full bg-[#a94c64]" />

          <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-[#71656a] sm:text-base">
            Ritas Beauty World mainly serves women and girls in Raipur.
            Their customers include:
          </p>
        </div>

        {/* Customer groups */}
        <div className="mb-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {customerGroups.map((group, index) => (
            <div
              key={group}
              className="flex min-h-[90px] items-center gap-4 rounded-xl border border-[#f0e5e9] bg-[#fffafa] p-5 transition-colors hover:border-[#d9a6b4]"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f7e9ee] text-sm font-semibold text-[#98455f]">
                {index + 1}
              </span>

              <p className="text-sm font-semibold leading-6 text-[#49343d] sm:text-base">
                {group}
              </p>
            </div>
          ))}
        </div>

        {/* Areas served */}
        <div>
          <div className="mb-7">
            <h3 className="text-xl font-bold leading-snug text-[#4d1130] sm:text-2xl">
              What Areas Does Ritas Beauty World Serve?
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#71656a] sm:text-base">
              Ritas Beauty World mainly serves all the areas of Raipur.
              Their customers mainly come from the below-mentioned
              localities and areas of Raipur.
            </p>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#eee3e7]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] border-collapse text-left">
                <thead>
                  <tr className="bg-[#f8edf1]">
                    <th className="w-[25%] border-b border-[#ead9df] px-5 py-4 text-sm font-bold text-[#4d1130]">
                      Locality
                    </th>

                    <th className="border-b border-[#ead9df] px-5 py-4 text-sm font-bold text-[#4d1130]">
                      Main Areas
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {areas.map((area, index) => (
                    <tr
                      key={area.locality}
                      className={
                        index % 2 === 0
                          ? "bg-white"
                          : "bg-[#fffafa]"
                      }
                    >
                      <td className="border-b border-[#f0e8eb] px-5 py-4 align-top text-sm font-semibold text-[#503642]">
                        {area.locality}
                      </td>

                      <td className="border-b border-[#f0e8eb] px-5 py-4 text-sm leading-7 text-[#71656a]">
                        {area.mainAreas.join(", ")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-3 text-xs leading-6 text-[#92848a]">
            The above localities represent the areas served by
            Ritas Beauty World in and around Raipur.
          </p>
        </div>

        {/* Customers from outside Raipur */}
        <div className="mt-12 rounded-2xl border border-[#f0e1e6] bg-[#fff8fa] p-6 sm:p-8">
          <h3 className="text-xl font-bold leading-snug text-[#4d1130] sm:text-2xl">
            Do Customers Come to Ritas Beauty World from Outside Raipur?
          </h3>

          <p className="mt-3 max-w-4xl text-sm leading-7 text-[#71656a] sm:text-base">
            Yes, customers also visit Ritas Beauty World from nearby
            towns and surrounding areas outside Raipur. Customers
            planning a visit can contact the salon to confirm
            appointment availability.
          </p>

          <a
            href="https://maps.app.goo.gl/HEX5uocPXTV8DtmV6"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#8f3d59] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#713047]"
          >
            View Our Google Business Profile
            <span aria-hidden="true">↗</span>
          </a>
        </div>

      </div>
    </section>
  );
}
