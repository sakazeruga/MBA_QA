'use client';

import React from 'react';
import { RankTitle, getRankConfig } from '@/lib/types';

interface RankBadgeProps {
    rank: RankTitle;
    size?: 'sm' | 'md' | 'lg';
    showLabel?: boolean;
}

export function RankBadge({ rank, size = 'md', showLabel = true }: RankBadgeProps) {
    const config = getRankConfig(rank);

    const sizeClasses: Record<string, string> = {
        sm: 'rank-badge--sm',
        md: 'rank-badge--md',
        lg: 'rank-badge--lg',
    };

    return (
        <span
            className={`rank-badge ${sizeClasses[size]}`}
            style={{
                background: config.bgGradient,
                color: rank === 'Gold' || rank === 'Bronze' ? '#1a1a2e' : '#ffffff',
            }}
        >
            <span className="rank-diamond">◆</span>
            {showLabel && <span className="rank-label">{rank}</span>}
        </span>
    );
}
