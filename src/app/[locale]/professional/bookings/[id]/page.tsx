"use client";

import React from "react";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getBookingsProfessionalByIdQueryOptions } from "@/features/bookings/api/booking-api";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Badge } from "@/shared/ui/badge";
import { Separator } from "@/shared/ui/separator";
import { Calendar, Clock, User, FileText } from "lucide-react";
import BookingActions from "@/features/bookings/ui/booking-actions";
import ReviewsList from "@/features/reviews/ui/reviews-list";

export default function BookingDetailPage() {
  const params = useParams();
  const id: string | number =
    typeof params.id === "string"
      ? params.id
      : Array.isArray(params.id)
      ? params.id[0]
      : "";

  const {
    data: booking,
    isLoading,
    error,
  } = useQuery(getBookingsProfessionalByIdQueryOptions(Number(id)));

  const formatDateTime = (iso: string) =>
    new Date(iso).toLocaleString("ru-RU", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  if (!id) {
    return <p className="p-4 text-red-500">ID не указан</p>;
  }

  if (isLoading) {
    return <p className="p-4 text-muted-foreground">Загрузка...</p>;
  }

  if (error || !booking) {
    return <p className="p-4 text-red-500">Ошибка загрузки бронирования</p>;
  }

  return (
    <div className="lg:w-[75vw] w-[90vw] m-auto">
      <h1 className="text-2xl font-bold mb-4">Детали Бронирования</h1>

      <Card>
        <CardHeader>
          <CardTitle className="flex justify-between items-center flex-col lg:flex-row">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="w-5 h-5" />
              <span>
                Дата бронирования : {formatDateTime(booking.start_time)}
              </span>
            </div>
            <Badge
              variant={booking.status === "PENDING" ? "default" : "secondary"}
            >
              {booking.status === "PENDING"
                ? "Ожидает подтверждения"
                : booking.status === "CANCELLED"
                ? "Отменено"
                : "Подтверждено"}
            </Badge>
          </CardTitle>
        </CardHeader>

        <Separator />

        <CardContent className="space-y-3 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <User className="w-4 h-4" />
            <span>Клиент ID: {booking.client}</span>
          </div>

          <div className="flex items-center gap-2 text-muted-foreground">
            <FileText className="w-4 h-4" />
            <span>Услуга ID: {booking.service}</span>
          </div>

          {booking.notes && (
            <div>
              <p className="font-medium">Заметки:</p>
              <p>{booking.notes}</p>
            </div>
          )}

          {booking.cancellation_reason && (
            <div className="text-red-500">
              <p className="font-medium">Причина отмены:</p>
              <p>{booking.cancellation_reason}</p>
            </div>
          )}

          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>Создано: {formatDateTime(booking.created_at)}</span>
          </div>
          {booking?.status == "PENDING" ? (
            <BookingActions id={booking?.id} />
          ) : (
            <p className="">
              {booking?.status == "COMPLETED" ? "Подтвержденно" : "Отклонено"}
            </p>
          )}
        </CardContent>
      </Card>
      <ReviewsList bookingId={id} />
    </div>
  );
}
