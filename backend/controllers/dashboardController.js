import Application from "../models/Application.js";

export const getDashboardStats = async (req, res) => {
    try {
        const result = await Application.aggregate([
            {
                $match: {
                    userId: req.user._id
                }
            },
            {
                $group: {
                    _id: "$status",
                    count: {
                        $sum: 1
                    }
                }
            }
        ]);

        const stats = {
            total: 0,
            Saved: 0,
            Applied: 0,
            Assessment: 0,
            Interview: 0,
            Offer: 0,
            Rejected: 0
        };

        for (const item of result) {
            stats[item._id] = item.count;
            stats.total += item.count;
        }

        return res.status(200).json({
            success: true,
            stats
        });

    } catch (error) {
        console.error(error.message);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};