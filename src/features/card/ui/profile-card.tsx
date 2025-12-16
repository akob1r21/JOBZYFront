"use client";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { getUsersQueryOptions } from "../api/profileApi";
import { IUser } from "../model/types";
import UserCard from "./user-card";
import {
  MotionDivListChildren,
  MotionDivListContainer,
} from "@/shared/ui/motion-componets";

export default function ProfileCard() {
  const { data, isLoading, error } = useQuery(getUsersQueryOptions());
  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error</p>;
  return (
    <>
      <div className="w-[90%] m-auto">
        <h2 className="text-4xl text-center py-[40px]">
          The Best Professionals
        </h2>
        <MotionDivListContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-[20px]">
          {Array.isArray(data) &&
            data.slice(0, 4).map((user: IUser) => (
              <MotionDivListChildren key={user?.id}>
                <UserCard
                  name={user?.name}
                  rating={user?.rating}
                  category={user?.category}
                  description={user?.category}
                  imageUrl={user?.avatar}
                />
              </MotionDivListChildren>
            ))}
        </MotionDivListContainer>
      </div>
    </>
  );
}
