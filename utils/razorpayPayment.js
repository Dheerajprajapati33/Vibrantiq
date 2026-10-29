import RazorpayCheckout from "react-native-razorpay";


export const payment = async ({
  key,
  orderId,
  amount,
  name,
  description,
  customerName,
  customerPhone,
  customerEmail,
}) => {

  try {

    const options = {

      key: key,

      order_id: orderId,

      amount: Number(amount) * 100,

      currency: "INR",

      name,

      description,


      prefill: {

        name: customerName || "Vibrantiq User",

        email: customerEmail || "test@test.com",

        contact: customerPhone,

      },


      theme: {

        color:"#7C3AED"

      }

    };


    console.log(
      "RAZORPAY OPTIONS:",
      options
    );


    const data = await RazorpayCheckout.open(options);


    console.log(
      "RAZORPAY SUCCESS:",
      data
    );


    return {

      success:true,

      data:data

    };


  } catch(error){


    console.log(
      "RAZORPAY ERROR:",
      error
    );


    if(
      error?.code===0 ||
      error?.description==="Payment cancelled by user"
    ){

      return {

        success:false,

        cancelled:true,

        error

      };

    }


    return {

      success:false,

      cancelled:false,

      error:{
        description:
        error?.description ||
        "Payment failed"
      }

    };


  }

};