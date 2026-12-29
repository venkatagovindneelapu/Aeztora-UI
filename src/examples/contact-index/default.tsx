"use client";

import { PhoneIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ContactIndex } from "@/components/ui/contact-index";
import { facePhoto } from "@/lib/sample-photos";

const people = [
  ["Solveig", "Aas", "Boatyard"], ["Kwame", "Adjei", "Accounts"], ["Beatriz", "Alves", "Photos"], ["Amara", "Bello", "Shop"],
  ["Teun", "Brink", "Joinery"], ["Marguerite", "Dubois", "Translation"], ["Rhys", "Evans", "Guide, north trail"], ["Reto", "Frei", "Clock repair"],
  ["Hedda", "Grimstad", "Editor"], ["Kenji", "Hara", "Ceramics"], ["Anders", "Holm", "Harbour office"], ["Meera", "Iyer", "Plumbing"],
  ["Zofia", "Lis", "Garden"], ["Joris", "Maes", "Printer"], ["Wanjiru", "Mwangi", "Events"], ["Oona", "Niemi", "School"],
  ["Rafael", "Ortega", "Kitchen"], ["Callum", "Reid", "Ferry times"], ["Paloma", "Ruiz", "Light and sound"], ["Yara", "Silva", "Tide data"],
  ["Tomasz", "Wrona", "Roofing"],
].map(([first, last, work]) => ({ id: `${first}-${last}`, first, last, work }));

export default function ContactIndexDemo() {
  return (
    <ContactIndex
      label="Contacts"
      items={people}
      getName={(person) => person.last}
      className="max-w-sm"
      renderItem={(person) => (
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src={facePhoto(person.first)} alt="" />
            <AvatarFallback>{person.first[0]}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate">
              {person.first} <span className="font-medium">{person.last}</span>
            </p>
            <p className="truncate text-muted-foreground">{person.work}</p>
          </div>
          <Button variant="ghost" size="icon" aria-label={`Call ${person.first} ${person.last}`}>
            <PhoneIcon />
          </Button>
        </div>
      )}
    />
  );
}
