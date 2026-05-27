// Auto-Confession Logic for Demon Hours

export function getAutoConfession(): string {
  return "I confess… I pooped my pants.";
}

export function getAutoConfessionToast(): string {
  return "Your confession was adjusted. You can delete it or keep it.";
}

export function shouldTriggerAutoConfession(
  text: string, 
  isDemonHour: boolean, 
  violationCategory?: string
): boolean {
  return isDemonHour && violationCategory !== null && violationCategory !== undefined;
}

export function getAutoConfessionMessage(): string {
  return "Auto-Confession 🫠 — keep it or delete it?";
}

export function getKeepMessage(): string {
  return "Kept. Poop streak +1 💩";
}

export function getDeleteMessage(): string {
  return "Deleted.";
}

export function isAutoConfessionText(text: string): boolean {
  return text === getAutoConfession();
}

export function getAutoConfessionTimeLimit(): number {
  return 10 * 60 * 1000; // 10 minutes in milliseconds
}

export function isWithinAutoConfessionTimeLimit(createdAt: string): boolean {
  const created = new Date(createdAt);
  const now = new Date();
  const diff = now.getTime() - created.getTime();
  
  return diff <= getAutoConfessionTimeLimit();
}
