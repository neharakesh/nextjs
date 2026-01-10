'use client'
import React from 'react';

export default function Lectures({ params }) {
    const resolvedParams = React.use(params); // 👈 unwrap Promise

    console.log(resolvedParams);

    return (
        <div>Lecture {resolvedParams.id}</div>
    );
}
