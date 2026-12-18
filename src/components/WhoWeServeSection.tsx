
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
      className="bg-white px-4 py-0 sm:px-6"
    >
      <div className="mx-auto max-w-[1200px]">

        {/* Main heading */}
        <div className="mx-auto mb-8 max-w-4xl text-center">
          <h2
            id="who-we-serve-heading"
            className="bg-gradient-to-r from-[#d4145a] via-[#8e0754] to-[#35053f] bg-clip-text text-[26px] font-bold leading-[1.3] tracking-tight text-transparent sm:text-[32px]"
          >
            Who does Rita’s Beauty World serve?
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-base leading-[1.6] text-black">
            Ritas Beauty World mainly serves women and girls in Raipur.
            Their customers include:
          </p>
        </div>

        {/* Customer groups */}
        <div className="mb-10">
          <ul className="mx-auto flex w-fit max-w-4xl flex-col gap-2">
            {customerGroups.map((group) => (
              <li
                key={group}
                className="flex items-start gap-3 text-left text-base leading-[1.6] text-black"
              >
                <span className="mt-[9px] h-2 w-2 shrink-0 rounded-full bg-[#a94c64]" />
                {group}
              </li>
            ))}
          </ul>
        </div>

        {/* Areas served */}
        <div>
          <div className="mb-5 text-center">
            <h3 className="bg-gradient-to-r from-[#d4145a] via-[#8e0754] to-[#35053f] bg-clip-text text-[22px] font-bold leading-[1.3] tracking-tight text-transparent sm:text-2xl">
              What areas does Rita’s Beauty World serve?
            </h3>

            <p className="mt-4 text-base leading-[1.6] text-black">
              Ritas Beauty World mainly serves all the areas of Raipur.
              Their customers mainly come from the below-mentioned
              localities and areas of Raipur.
            </p>
          </div>

          <div className="overflow-x-auto overflow-y-visible rounded-xl border border-[#eee3e7]">
            <div>
              <table className="w-full min-w-[650px] border-collapse text-left">
                <thead>
                  <tr>
                    <th className="w-[25%] border-b border-[#ead9df] bg-[#f8edf1] px-5 py-4 text-base font-bold text-[#4d1130] shadow-[0_3px_6px_rgba(0,0,0,0.08)]">
                      Locality
                    </th>

                    <th className="border-b border-[#ead9df] bg-[#f8edf1] px-5 py-4 text-base font-bold text-[#4d1130] shadow-[0_3px_6px_rgba(0,0,0,0.08)]">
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
                      <td className="border-b border-[#f0e8eb] px-5 py-4 align-top text-base font-semibold leading-[1.6] text-black">
                        {area.locality}
                      </td>

                      <td className="border-b border-[#f0e8eb] px-5 py-4 text-base leading-[1.6] text-black">
                        {area.mainAreas.join(", ")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Customers from outside Raipur */}
        <div className="mt-8 text-center">
          <h4 className="bg-gradient-to-r from-[#d4145a] via-[#8e0754] to-[#35053f] bg-clip-text text-xl font-bold leading-[1.4] tracking-tight text-transparent">
            Do customers come to Rita’s Beauty World from outside Raipur?
          </h4>

          <p className="mx-auto mt-4 max-w-4xl text-base leading-[1.6] text-black">
            Yes, customers also visit Ritas Beauty World from nearby
            towns and surrounding areas outside Raipur. Customers
            planning a visit can contact the salon to confirm
            appointment availability.
          </p>

          


<div className="mt-6 w-full overflow-hidden rounded-xl border border-[#eee3e7] shadow-sm">

  {/* Desktop map - existing map */}
  <div className="hidden w-full md:block">
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d8171067.051473955!2d72.99144123155787!3d26.87723342836546!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28ddc2f6373d43%3A0x4df1d98c044b48c6!2sRitas%20Beauty%20World!5e1!3m2!1sen!2sin!4v1797589282731!5m2!1sen!2sin"
      className="block h-[350px] w-full"
      style={{ border: 0 }}
      allowFullScreen
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
      title="Ritas Beauty World Desktop Map"
    />
  </div>

  {/* Mobile map - new zoomed-in map */}
  
{/* Mobile map - centered */}
<div className="flex w-full items-center justify-center md:hidden">
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.4962819419065!2d81.672294!3d21.2518142!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28ddc2f6373d43%3A0x4df1d98c044b48c6!2sRitas%20Beauty%20World!5e0!3m2!1sen!2sin!4v1797598169963!5m2!1sen!2sin"
    className="mx-auto block h-[300px] w-full max-w-full"
    style={{
      border: 0,
      width: "100%",
      maxWidth: "100%",
      display: "block",
      marginLeft: "auto",
      marginRight: "auto",
    }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="strict-origin-when-cross-origin"
    title="Ritas Beauty World Mobile Map"
  />
</div>


</div>




        </div>

      </div>
    </section>
  );
}
