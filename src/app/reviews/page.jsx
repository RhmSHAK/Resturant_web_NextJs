"use client"
import ReviewsCard from '@/component/cards/ReviewsCard';
import React, { useEffect, useState } from 'react';
import ReviewLoading from './ReviewLoading';

const ReviewsPage = () => {

    const [review,setReview] = useState([])
    const [loading,setLoading]= useState(true)

    useEffect(()=>{
        fetch(" https://taxi-kitchen-api.vercel.app/api/v1/reviews")
         .then(res=>res.json())
         .then((data)=>
            {
                setReview(data.reviews || [])
                setLoading(false)
            })   
        
    },[])

    if(loading){
       return <ReviewLoading></ReviewLoading>
    }

    return (
        <div>
            <h2 className="text-4xl text-center font-bold">Total Review <span className="text-green-400">{review.length}</span></h2>
            <div className="grid grid-cols-3 my-5 gap-5">
                {
                    review.map((rev)=>
                        <ReviewsCard rev={rev} key={rev.id}></ReviewsCard>
                    )
                }
            </div>
        </div>
    );
};

export default ReviewsPage;