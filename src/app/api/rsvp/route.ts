import { validateRSVP } from "@/lib/rsvp";

export async function POST(request: Request) {
  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return Response.json({ ok: false, message: "Please send a valid JSON reply." }, { status: 400 });
  }

  const result = validateRSVP(input);
  if (!result.ok) return Response.json(result, { status: 400 });

  return Response.json({ ok: true });
}
