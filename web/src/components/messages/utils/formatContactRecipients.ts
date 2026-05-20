import type { Contact } from "../../../shared/types";

export function formatContactRecipients(
  contacts: Contact[],
  contactIds: string[],
) {
  const names = contactIds
    .map((id) => contacts.find((contact) => contact.id === id)?.name)
    .filter((name): name is string => Boolean(name));

  if (names.length === 0) {
    return `${contactIds.length} contato(s)`;
  }

  if (names.length <= 2) {
    return names.join(", ");
  }

  return `${names.slice(0, 2).join(", ")} +${names.length - 2}`;
}
