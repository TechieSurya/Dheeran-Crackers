import React, { useState, useEffect } from 'react';

const Offers = () => {
    const [timeLeft, setTimeLeft] = useState({
        days: 5,
        hours: 12,
        minutes: 45,
        seconds: 30
    });

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                let { days, hours, minutes, seconds } = prev;
                if (seconds > 0) seconds--;
                else {
                    seconds = 59;
                    if (minutes > 0) minutes--;
                    else {
                        minutes = 59;
                        if (hours > 0) hours--;
                        else {
                            hours = 23;
                            if (days > 0) days--;
                        }
                    }
                }
                return { days, hours, minutes, seconds };
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const offers = [
        { id: 1, title: 'Diwali Super Sale', desc: 'Up to 50% OFF on all combos', code: 'DIWALI50', color: '#DC2626' },
        { id: 2, title: 'Flash Sale', desc: 'Limited stock available', code: 'FLASH30', color: '#2563EB' },
        { id: 3, title: 'Bulk Discount', desc: 'Get 40% OFF on ₹5000+', code: 'BULK40', color: '#B91C1C' }
    ];

    return (
        <div style={styles.section}>
            <div style={styles.container}>
                <div style={styles.header}>
                    <span style={styles.badge}>Limited Time Only</span>
                    <h2 style={styles.title}>Festival Offers & Deals</h2>
                    <p style={styles.subtitle}>Grab the best deals before they're gone!</p>
                </div>

                <div style={styles.timerWrapper}>
                    <h3 style={styles.timerLabel}>Sale Ends In:</h3>
                    <div style={styles.timer}>
                        <div style={styles.timeBox}>
                            <div style={styles.timeValue}>{String(timeLeft.days).padStart(2, '0')}</div>
                            <div style={styles.timeLabel}>Days</div>
                        </div>
                        <span style={styles.separator}>:</span>
                        <div style={styles.timeBox}>
                            <div style={styles.timeValue}>{String(timeLeft.hours).padStart(2, '0')}</div>
                            <div style={styles.timeLabel}>Hours</div>
                        </div>
                        <span style={styles.separator}>:</span>
                        <div style={styles.timeBox}>
                            <div style={styles.timeValue}>{String(timeLeft.minutes).padStart(2, '0')}</div>
                            <div style={styles.timeLabel}>Mins</div>
                        </div>
                        <span style={styles.separator}>:</span>
                        <div style={styles.timeBox}>
                            <div style={styles.timeValue}>{String(timeLeft.seconds).padStart(2, '0')}</div>
                            <div style={styles.timeLabel}>Secs</div>
                        </div>
                    </div>
                </div>

                <div style={styles.grid}>
                    {offers.map((offer) => (
                        <div key={offer.id} style={{ ...styles.card, borderLeft: `5px solid ${offer.color}` }}>
                            <h3 style={styles.offerTitle}>{offer.title}</h3>
                            <p style={styles.offerDesc}>{offer.desc}</p>
                            <div style={styles.codeWrapper}>
                                <span style={styles.codeLabel}>Use Code:</span>
                                <div style={styles.code}>{offer.code}</div>
                            </div>
                            <button style={{ ...styles.shopButton, backgroundColor: offer.color }}>Shop Now</button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const styles = {
    section: {
        padding: '60px 20px',
        backgroundColor: '#f8f9fa'
    },
    container: {
        maxWidth: '1200px',
        margin: '0 auto'
    },
    header: {
        textAlign: 'center',
        marginBottom: '40px'
    },
    badge: {
        display: 'inline-block',
        padding: '8px 20px',
        backgroundColor: '#DC2626',
        color: '#fff',
        borderRadius: '20px',
        fontSize: '14px',
        fontWeight: '600',
        marginBottom: '15px'
    },
    title: {
        fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
        fontWeight: '700',
        color: '#2c3e50',
        marginBottom: '10px'
    },
    subtitle: {
        fontSize: 'clamp(1rem, 2vw, 1.1rem)',
        color: '#7f8c8d',
        margin: 0
    },
    timerWrapper: {
        textAlign: 'center',
        marginBottom: '40px'
    },
    timerLabel: {
        fontSize: '1.3rem',
        fontWeight: '600',
        color: '#2c3e50',
        marginBottom: '20px'
    },
    timer: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '15px',
        flexWrap: 'wrap'
    },
    timeBox: {
        backgroundColor: '#2c3e50',
        padding: '20px 15px',
        borderRadius: '8px',
        minWidth: '85px',
        textAlign: 'center'
    },
    timeValue: {
        fontSize: '2rem',
        fontWeight: '700',
        color: '#fff',
        lineHeight: '1'
    },
    timeLabel: {
        fontSize: '0.85rem',
        color: '#ecf0f1',
        marginTop: '5px',
        fontWeight: '500'
    },
    separator: {
        fontSize: '2rem',
        fontWeight: '700',
        color: '#2c3e50'
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '25px'
    },
    card: {
        backgroundColor: '#fff',
        padding: '30px 25px',
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.08)'
    },
    offerTitle: {
        fontSize: '1.5rem',
        fontWeight: '700',
        color: '#2c3e50',
        marginBottom: '10px'
    },
    offerDesc: {
        fontSize: '1rem',
        color: '#7f8c8d',
        marginBottom: '20px'
    },
    codeWrapper: {
        marginBottom: '20px'
    },
    codeLabel: {
        display: 'block',
        fontSize: '0.9rem',
        color: '#95a5a6',
        marginBottom: '8px',
        fontWeight: '500'
    },
    code: {
        display: 'inline-block',
        padding: '10px 20px',
        backgroundColor: '#ecf0f1',
        border: '2px dashed #bdc3c7',
        borderRadius: '6px',
        fontSize: '1.2rem',
        fontWeight: '700',
        color: '#2c3e50',
        letterSpacing: '2px'
    },
    shopButton: {
        width: '100%',
        padding: '12px',
        color: '#fff',
        border: 'none',
        borderRadius: '6px',
        fontSize: '15px',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'opacity 0.3s'
    }
};

export default Offers;
