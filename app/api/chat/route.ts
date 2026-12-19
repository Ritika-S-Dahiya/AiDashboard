
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const message = body.message?.toLowerCase().trim();

    if (!message || typeof message !== "string") {
      return Response.json(
        { error: "Please enter a valid question." },
        { status: 400 }
      );
    }

    let reply = "";

    if (
      message.includes("revenue") ||
      message.includes("income") ||
      message.includes("sales")
    ) {
      reply =
        "Your sample dashboard shows total revenue of $48,294, with a 12.8% increase compared with the previous month.";
    } else if (
      message.includes("user") ||
      message.includes("customer")
    ) {
      reply =
        "Your sample dashboard currently shows 12,840 registered users, with user growth of 8.2%.";
    } else if (message.includes("growth")) {
      reply =
        "Your sample business growth rate is 24.6%, showing a positive trend.";
    } else if (
      message.includes("conversion") ||
      message.includes("convert")
    ) {
      reply =
        "Your sample conversion rate is 6.84%, which is 2.4% higher than the previous month.";
    } else if (
      message.includes("traffic") ||
      message.includes("visitor")
    ) {
      reply =
        "Your sample traffic sources are Organic Search (45%), Social Media (27%), Direct (16%) and Other (12%).";
    } else if (
      message.includes("summary") ||
      message.includes("performance") ||
      message.includes("overview")
    ) {
      reply =
        "Here's your business summary:\n\nRevenue: $48,294\nUsers: 12,840\nConversion Rate: 6.84%\nGrowth Rate: 24.6%\n\nThese are sample dashboard figures.";
    } else if (
      message.includes("hello") ||
      message.includes("hi") ||
      message.includes("hey")
    ) {
      reply =
        "Hello! Welcome to AiDashboard. I'm your dashboard assistant. I can help you understand revenue, users, growth, conversions and website traffic.";
    } else if (
      message.includes("help") ||
      message.includes("what can you do")
    ) {
      reply =
        "I can help you explore your AiDashboard dashboard. Ask me about revenue, registered users, business growth, conversion rate, website traffic or overall performance.";
    } else {
      reply =
        "I'm here to help you explore your dashboard! Try asking about revenue, users, growth, conversion rate, traffic or overall business performance.";
    }

    return Response.json({ reply });

  } catch (error) {
    console.error("AiDashboard API Error:", error);

    return Response.json(
      { error: "Unable to process your question. Please try again." },
      { status: 500 }
    );
  }
}
