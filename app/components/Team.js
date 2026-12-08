import Image from "next/image";
import {
  container,
  section,
  sectionSubtitle,
  sectionTitle,
} from "@/app/lib/ui";

// Vervang de placeholders door echte gegevens en foto's.
// Foto's in public/images/team/, liefst vierkant met het gezicht in het
// midden (ze worden rond bijgesneden), minstens 300px breed.
const team = [
  {
    name: "Alexandra de Jong- van Riel",
    role: "Eigenaar",
    image: "/images/team/websitealex.jpg",
  },
  {
    name: "Jelmer Schoenmakers",
    role: "Technisch Specialist Personenauto's - Chef Werkplaats",
    image: "/images/team/websitejelmer.jpg",
  },
  {
    name: "Menno Boeren",
    role: "Eerst Autotechnicus",
    image: "/images/team/website-menno.jpg",
  },
  {
    name: "Bram Martens",
    role: "Monteur / Schadehersteller",
    image: "/images/team/websitebram2.jpg",
  },
  {
    name: "Jeroen Dirven",
    role: "Monteur",
    image: "/images/team/medewerker-1.svg",
  },
  {
    name: "Irma Gouverneur",
    role: "Administratief Medewerkster",
    image: "/images/team/websiteirma-2.jpg",
  },
];

export default function Team() {
  return (
    <section id="team" className={`bg-muted ${section}`}>
      <div className={container}>
        <h2 data-reveal className={sectionTitle}>
          Ons team
        </h2>
        <p data-reveal className={sectionSubtitle}>
          De mensen die elke dag voor u en uw auto klaarstaan.
        </p>

        {/* Compacte ronde foto's met naam en functie eronder. */}
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {team.map((member, index) => (
            <div
              key={`${member.role}-${index}`}
              data-reveal
              className="group text-center"
            >
              <figure className="relative mx-auto mb-4 aspect-square w-[110px] max-w-full overflow-hidden rounded-full border-4 border-white shadow-[0_6px_14px_rgb(10_10_10/0.12)] md:w-[140px]">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="140px"
                  className="object-cover transition-transform duration-400 group-hover:scale-106 motion-reduce:transition-none"
                />
              </figure>
              <h3 className="mb-0.5 text-lg/[1.3] text-brand uppercase">
                {member.name}
              </h3>
              <p className="text-[0.95rem] text-[#4a4a4a]">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
