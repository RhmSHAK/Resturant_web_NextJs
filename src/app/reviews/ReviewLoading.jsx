
import ReviewSkeleton from '@/component/skeletons/ReviewSkeleton';
import React from 'react';

const ReviewLoading = () => {
    return (
        <div className="grid my-5 grid-cols-3 gap-3">
            {
                [...Array(12)].map((_ ,index)=> <ReviewSkeleton key={index}></ReviewSkeleton>)
            }
        </div>
    );
};

export default ReviewLoading;