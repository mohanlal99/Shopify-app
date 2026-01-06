import { useEffect } from "react";
import { useLoaderData } from "react-router";
import { authenticate } from "../shopify.server";

export const loader = async ({ request }) => {
  await authenticate.admin(request);

  const data = await request.json();

  console.log("Loader Data:", data);

  return {
    customers: []
  };
};

export const action = async ({ request }) => {
  const { admin } = await authenticate.admin(request);
  
  return {
    product: null
  };
};

export default function Customers() {
  

  return (
   <div>

        <h1>Customers Page</h1>
   </div>
  );
}
