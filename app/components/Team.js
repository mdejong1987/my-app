import Image from "next/image";

// Vervang de placeholders door echte gegevens en foto's.
// Foto's in public/images/team/, liefst vierkant met het gezicht in het
// midden (ze worden rond bijgesneden), minstens 300px breed.
const team = [
  {
    name: "Alexandra van Riel",
    role: "Eigenaar",
    image: "/images/team/medewerker-1.svg",
  },
  {
    name: "Naam Achternaam",
    role: "APK-keurmeester",
    image: "/images/team/medewerker-2.svg",
  },
  {
    name: "Naam Achternaam",
    role: "Monteur",
    image: "/images/team/medewerker-3.svg",
  },
  {
    name: "Naam Achternaam",
    role: "Receptie & planning",
    image: "/images/team/medewerker-4.svg",
  },
  {
    name: "Alexandra van Riel",
    role: "Eigenaar",
    image: "/images/team/medewerker-1.svg",
  },
  {
    name: "Naam Achternaam",
    role: "APK-keurmeester",
    image: "/images/team/medewerker-2.svg",
  },
  {
    name: "Naam Achternaam",
    role: "Monteur",
    image: "/images/team/medewerker-3.svg",
  },
  {
    name: "Naam Achternaam",
    role: "Receptie & planning",
    image: "/images/team/medewerker-4.svg",
  },
];

export default function Team() {
  return (
    <section id="team" className="section content-main content-main--team">
      <div className="content container">
        <h2 className="section-title">Ons team</h2>
        <p className="section-subtitle">
          De mensen die elke dag voor u en uw auto klaarstaan.
        </p>

        <div className="columns is-multiline is-mobile">
          {team.map((member, index) => (
            <div
              key={`${member.role}-${index}`}
              className="column is-half-mobile is-one-quarter-tablet"
            >
              <div className="team-member">
                <figure className="team-member__photo">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="140px"
                    className="team-member__image"
                  />
                </figure>
                <h3 className="team-member__name">{member.name}</h3>
                <p className="team-member__role">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
