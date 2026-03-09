import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const executeTrade = async (req, res) => {
  const { userId, coinId, symbol, amountUSD, executionPrice, type } = req.body;

  try {
    console.log("Received Trade Request:", {
      userId,
      coinId,
    });
    const result = await prisma.$transaction(async (tx) => {
      const wallet = await tx.wallet.findUnique({ where: { userId } });
      if (!wallet || wallet.usdtBalance < amountUSD) {
        throw new Error("Insufficient USDT Balance");
      }

      const quantity = amountUSD / executionPrice;

      const updatedWallet = await tx.wallet.update({
        where: { userId },
        data: { usdtBalance: { decrement: amountUSD } },
      });

      const portfolio = await tx.portfolio.upsert({
        where: { userId_coinId: { userId, coinId } },
        update: {
          quantity: { increment: quantity },
          avgPrice: executionPrice,
        },
        create: {
          userId,
          coinId,
          symbol,
          quantity,
          avgPrice: executionPrice,
        },
      });

      const order = await tx.userOrders.create({
        data: {
          userId,
          coinId,
          symbol,
          type: "BUY",
          quantity,
          priceAtTrade: executionPrice,
          totalCost: amountUSD,
        },
      });

      return { updatedWallet, portfolio, order };
    });

    res.status(200).json({ success: true, data: result });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
