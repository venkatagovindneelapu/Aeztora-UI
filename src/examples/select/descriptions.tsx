import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const roles = [
  { value: "view", label: "Can view", text: "Read pages and comments" },
  { value: "comment", label: "Can comment", text: "Leave comments, change nothing" },
  { value: "edit", label: "Can edit", text: "Change pages and invite people" },
  { value: "full", label: "Full access", text: "Edit, share and delete" },
];

export default function SelectDescriptions() {
  return (
    <Select items={roles} defaultValue="comment">
      <SelectTrigger aria-label="Access">
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end" alignItemWithTrigger={false}>
        <SelectGroup>
          {roles.map((role) => (
            <SelectItem key={role.value} value={role.value}>
              <span className="flex flex-col">
                {role.label}
                <span className="text-xs text-muted-foreground">{role.text}</span>
              </span>
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
