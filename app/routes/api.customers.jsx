import { authenticate } from "../shopify.server";


export const loader = async ({ request }) => {
  

    console.log("App Proxy Action Invoked");


  return {
    status: 200
    ,success: "Action completed successfully"
  };
};

export const action = async ({ request }) => {
  const { admin }  = await authenticate.public.appProxy(request);

  console.log("App Proxy Action Invoked");



  return {
    status: 200
    ,success: "Action completed successfully"
  };
};