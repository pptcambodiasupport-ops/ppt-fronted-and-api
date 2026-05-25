import { NextResponse } from "next/server";
import validationRequest from "@/app/api/util/validationRequestFields";
import Model from "../model";
import ModelUser from "../../../../user/model";
import connectDB from "../../../../util/connectDB";
import mongoose from "mongoose";

export async function POST(request, { params }) {
  try {
    await connectDB();

    // Get data from request body
    const body = await request.json();
    const {
      user_id,
      search = "",
      range_type = "",
      tracking_start = null,
      tracking_end = null,
    } = body;

    // Check if user_id is empty
    if (!user_id) {
      return NextResponse.json(
        {
          success: false,
          message: "មិនមាន user_id!",
        },
        { status: 400 },
      );
    }

    // Validate user_id format
    if (!mongoose.Types.ObjectId.isValid(user_id)) {
      return NextResponse.json(
        {
          success: false,
          message: "user_id មិនត្រឹមត្រូវ!",
        },
        { status: 400 },
      );
    }

    // Build aggregation pipeline
    let pipeline = [];

    // Match stage for user_id
    let matchStage = { user_id: new mongoose.Types.ObjectId(user_id) };

    // Add search condition
    if (search) {
      matchStage.$or = [
        { office_name: { $regex: search, $options: "i" } },
        { full_address: { $regex: search, $options: "i" } },
        { note: { $regex: search, $options: "i" } },
      ];
    }

    // Add range_type filter
    if (range_type) {
      matchStage.range_type = range_type;
    }

    // Add tracking date range using aggregation
    if (tracking_start || tracking_end) {
      const trackingDateConditions = [];

      if (tracking_start) {
        const startDate = new Date(
          tracking_start.year || 1970,
          (tracking_start.month || 1) - 1,
          tracking_start.day || 1,
          tracking_start.hour || 0,
          tracking_start.minute || 0,
          tracking_start.seconde || 0,
        );

        trackingDateConditions.push({
          $gte: [
            {
              $dateFromParts: {
                year: "$tracking.year",
                month: "$tracking.month",
                day: "$tracking.day",
                hour: "$tracking.hour",
                minute: "$tracking.minute",
                second: "$tracking.second",
              },
            },
            startDate,
          ],
        });
      }

      if (tracking_end) {
        const endDate = new Date(
          tracking_end.year || 1970,
          (tracking_end.month || 1) - 1,
          tracking_end.day || 1,
          tracking_end.hour !== undefined ? tracking_end.hour : 23,
          tracking_end.minute !== undefined ? tracking_end.minute : 59,
          tracking_end.seconde !== undefined ? tracking_end.seconde : 59,
        );

        trackingDateConditions.push({
          $lte: [
            {
              $dateFromParts: {
                year: "$tracking.year",
                month: "$tracking.month",
                day: "$tracking.day",
                hour: "$tracking.hour",
                minute: "$tracking.minute",
                second: "$tracking.second",
              },
            },
            endDate,
          ],
        });
      }

      if (trackingDateConditions.length > 0) {
        matchStage.$expr = {
          $and: trackingDateConditions,
        };
      }
    }

    pipeline.push({ $match: matchStage });
    pipeline.push({ $sort: { created_date: -1 } });

    // Get all data without pagination
    const data = await Model.aggregate(pipeline);
    const total = data.length;

    // Calculate total working time
    let totalWorkingSeconds = 0;
    let workingIntervals = [];

    if (data.length > 0) {
      // Sort by tracking time (oldest first for calculation)
      const sortedData = [...data].sort((a, b) => {
        const dateA = new Date(
          a.tracking.year,
          a.tracking.month - 1,
          a.tracking.day,
          a.tracking.hour,
          a.tracking.minute,
          a.tracking.second,
        );
        const dateB = new Date(
          b.tracking.year,
          b.tracking.month - 1,
          b.tracking.day,
          b.tracking.hour,
          b.tracking.minute,
          b.tracking.second,
        );
        return dateA - dateB;
      });

      // Calculate time differences between consecutive records
      for (let i = 1; i < sortedData.length; i++) {
        const prev = sortedData[i - 1];
        const curr = sortedData[i];

        const prevTime = new Date(
          prev.tracking.year,
          prev.tracking.month - 1,
          prev.tracking.day,
          prev.tracking.hour,
          prev.tracking.minute,
          prev.tracking.second,
        );

        const currTime = new Date(
          curr.tracking.year,
          curr.tracking.month - 1,
          curr.tracking.day,
          curr.tracking.hour,
          curr.tracking.minute,
          curr.tracking.second,
        );

        const diffSeconds = Math.floor((currTime - prevTime) / 1000);

        // Only count if difference is reasonable (less than 1 hour / 3600 seconds)
        // This prevents counting long breaks as working time
        if (diffSeconds > 0 && diffSeconds < 3600) {
          totalWorkingSeconds += diffSeconds;
          // workingIntervals.push({
          //   // start: prev.tracking,
          //   // end: curr.tracking,
          //   duration_seconds: diffSeconds,
          //   duration_formatted: formatDuration(diffSeconds),
          // });
        }
      }
    }

    // Format total working time
    const totalWorkingHours = Math.floor(totalWorkingSeconds / 3600);
    const totalWorkingMinutes = Math.floor((totalWorkingSeconds % 3600) / 60);
    const totalWorkingSecs = totalWorkingSeconds % 60;

    //user
    const user = await ModelUser.findOne({
      _id: user_id,
    });

    // Success response with working time summary
    return NextResponse.json(
      {
        success: true,

        working_summary: {
          total_records: total,
          total_working_time: {
            seconds: totalWorkingSeconds,
            formatted: `${totalWorkingHours} hours ${totalWorkingMinutes} minutes ${totalWorkingSecs} seconds`,
            hours: totalWorkingHours,
            minutes: totalWorkingMinutes,
            seconds: totalWorkingSecs,
          },
          // working_intervals: workingIntervals,
          first_record: data.length > 0 ? data[data.length - 1].tracking : null,
          last_record: data.length > 0 ? data[0].tracking : null,
        },
        user: user,
        // total: total,
        // data: data,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error in POST request:", error);
    return NextResponse.json(
      {
        success: false,
        message: "មាន​បញ្ហាក្នុងប្រព័ន្ធ!",
        error: error.message,
      },
      { status: 500 },
    );
  }
}

// Helper function to format duration
function formatDuration(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return `${hours}h ${minutes}m ${secs}s`;
}
