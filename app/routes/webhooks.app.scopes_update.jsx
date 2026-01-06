import { authenticate } from "../shopify.server";
import db from "../db.server";

export const loader = async ({ request }) => {

  console.log("Scopes Update Webhook Invoked");
  console.log("Scopes Update Webhook Invoked", await request.json());
  

  return new Response();
};
export const action = async ({ request }) => {

  console.log("Scopes Update Webhook Invoked");
  const { payload, session, topic, shop } = await authenticate.webhook(request);
  console.log("Scopes Update Webhook Invoked", { payload, session, topic, shop });
  
  console.log(`Received ${topic} webhook for ${shop}`);
  const current = payload.current;

  if (session) {
    await db.session.update({
      where: {
        id: session.id,
      },
      data: {
        scope: current.toString(),
      },
    });
  }

  return new Response();
};
