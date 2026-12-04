
exports.handler = async function () {
  try {
    const response = await fetch(
      "https://api.oropocket.com/public/prices",
      {
        headers: { "Accept": "application/json" }
      }
    );

    const body = await response.text();

    return {
      statusCode: response.status,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "public, max-age=60"
      },
      body
    };

  } catch (error) {
    return {
      statusCode: 502,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        error: "Upstream price feed unavailable",
        detail: error.message
      })
    };
  }
};
