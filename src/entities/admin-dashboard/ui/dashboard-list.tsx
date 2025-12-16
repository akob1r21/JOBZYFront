"use client";

import { useQuery } from "@tanstack/react-query";
import { getAdminDashboardQueryOptions } from "../model/admin-dashboard-api";
import { useTranslations } from "next-intl";
import { LoadingIndicator } from "@/shared/ui/MyLoading";

import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import dynamic from "next/dynamic";
const ServiceStatsChart = dynamic(() => import("./serviceChart"), {
  ssr: false,
});
export default function DashboardList() {
  const t = useTranslations("AdminDashboard");

  const { data } = useQuery(getAdminDashboardQueryOptions());

  if (!data)
    return (
      <div className="flex items-center justify-center mt-[30%]">
        <LoadingIndicator label="admin" size="xl" />
      </div>
    );

  const {
    booking_stats,
    payment_stats,
    professional_stats,
    review_stats,
    system_health,
    user_stats,
  } = data;
  console.log(data);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
      <Card className="shadow-xl">
        <CardHeader>
          <CardTitle>📆 {t("bookings.title")}</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            {t("bookings.total")}: {booking_stats?.total_bookings}
          </p>
          <p>
            {t("bookings.completed")}: {booking_stats?.completed_bookings}
          </p>
          <p>
            {t("bookings.cancelled")}: {booking_stats?.cancelled_bookings}
          </p>
          <p>
            {t("bookings.pending")}: {booking_stats?.pending_bookings}
          </p>
        </CardContent>
      </Card>

      <Card className="shadow-xl">
        <CardHeader>
          <CardTitle>💰 {t("payments.title")}</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            {t("payments.totalRevenue")}: ${payment_stats?.total_revenue}
          </p>
          <p>
            {t("payments.averagePayment")}: ${payment_stats?.average_payment}
          </p>
        </CardContent>
      </Card>

      <Card className="shadow-xl">
        <CardHeader>
          <CardTitle>👩‍🔧 {t("professionals?.title")}</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            {t("professionals.total")}:{" "}
            {professional_stats?.total_professionals}
          </p>
          <p>
            {t("professionals.active")}:{" "}
            {professional_stats?.active_professionals}
          </p>
        </CardContent>
      </Card>

      <Card className="shadow-xl">
        <CardHeader>
          <CardTitle>⭐ {t("reviews.title")}</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            {t("reviews.total")}: {review_stats?.total_reviews}
          </p>
          <p>
            {t("reviews.averageRating")}: {review_stats?.average_rating}
          </p>
        </CardContent>
      </Card>

      <Card className="shadow-xl">
        <CardHeader>
          <CardTitle>🛠️ {t("services.title")}</CardTitle>
        </CardHeader>
        <CardContent>
          <ServiceStatsChart />
        </CardContent>
      </Card>

      <Card className="shadow-xl">
        <CardHeader>
          <CardTitle>📊 {t("users.title")}</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            {t("users.total")}: {user_stats?.total_users}
          </p>
          <p>
            {t("users.professionals")}: {user_stats?.professional_users}
          </p>
          <p>
            {t("users.regular")}: {user_stats?.regular_users}
          </p>
          <p>
            {t("users.newThisMonth")}: {user_stats?.new_users_this_month}
          </p>
        </CardContent>
      </Card>

      <Card className="col-span-1 md:col-span-2">
        <CardHeader>
          <CardTitle>📈 {t("trends.title")}</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={booking_stats?.booking_trends?.monthly || []}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#4f46e5" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* SYSTEM HEALTH */}
      <Card>
        <CardHeader>
          <CardTitle>🧠 System Health</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Pending Bookings: {system_health?.pending_bookings}</p>
          <p>Unconfirmed Payments: {system_health?.unconfirmed_payments}</p>
        </CardContent>
      </Card>
    </div>
  );
}
