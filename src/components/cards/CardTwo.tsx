"use client";

import Image from "next/image";
import Link from "next/link";
import AddToCartBtnWrapper from "../AddToCartWrapper";
import { discountPercent } from "@/lib/utils";
import { useState } from "react";

const CardTwo = ({
  _id,
  title,
  image,
  price,
  unit_of_measure,
  oldPrice,
  shop_category,
}: AllProduct) => {
  const [imgError, setImgError] = useState(false);
  return (
    <div className="card-two bg-card border border-border p-2.5 md:p-4 rounded-sm relative transition-colors hover:border-primary">
      <Link
        href={`/products/${_id}`}
        className="absolute top-0 left-0 w-full h-full"
      />
      {/* discount */}
      {oldPrice && (
        <p className="discount absolute top-3 right-3 sm:top-5 sm:right-5 text-xs px-2 py-1 rounded-sm bg-green-600 text-white font-semibold">
          -{discountPercent(price, oldPrice)}
        </p>
      )}
      <div className="img rounded-sm overflow-hidden aspect-square relative">
        {imgError ? (
          <div className="w-full h-full bg-muted flex items-center justify-center">
            <span className="text-sm text-muted-foreground">Image not available</span>
          </div>
        ) : (
          <Image
            src={image[0]}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            alt={title}
            className="bg-muted object-contain"
            priority={true}
            onError={() => setImgError(true)}
          />
        )}
      </div>
      <div className="content mt-2 text-sm sm:text-base">
        <h3 className="mb-2 line-clamp-1" title={title}>
          {title}
        </h3>

        {oldPrice && (
          <del className="font-semibold text-xs text-gray-700 dark:text-gray-300">
            ${oldPrice.toFixed(2)}
          </del>
        )}

        <div className="flex justify-between items-center flex-wrap gap-2">
          <p className="font-semibold">
            <span>${price.toFixed(2)}</span>{" "}
            <span className="text-[10px] align-top text-gray-700 dark:text-gray-300">
              {unit_of_measure}
            </span>
          </p>

          <AddToCartBtnWrapper
            product={{
              _id,
              title,
              description: "",
              image,
              price,
              oldPrice,
              categories: [],
              rating: 0,
              amount: 1,
              unit_of_measure,
              shop_category,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default CardTwo;
