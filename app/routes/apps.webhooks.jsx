

export const action = async ({ request }) => {

  const data = await request.json();

  console.log("App Proxy Action Invoked", data);

//   await connectDB()

//   const customer = new Customers({
//     name : data.first_name,
//     email : data.email,
//     customer_id:data.customer_id
//   })

//   await customer.save()

  return {
    status: 200,
    success: "Action completed successfully",
  };
};
