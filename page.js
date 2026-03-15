import {r as n, j as e, L as i} from "./index-sjX9BMjT.js";
function p() {
    
      , d = [{
        icon: "ri-leaf-line",
        title: "Premium Ingredients",
        description: "Carefully selected from the finest sources worldwide"
    }, {
        icon: "ri-hand-heart-line",
        title: "Trusted Suppliers",
        description: "Long-term partnerships with certified producers"
    }, {
        icon: "ri-earth-line",
        title: "Sustainable Sourcing",
        description: "Committed to environmental responsibility"
    }, {
        icon: "ri-restaurant-line",
        title: "Professional Quality",
        description: "Trusted by chefs and culinary professionals"
    }]
      , m = t => {
        t.preventDefault(),
        console.log("Newsletter signup:", o),
        l("")
    }
    ;
    return e.jsxs("div", {
        className: "min-h-screen bg-[#FFFBF5]",
        children: [e.jsxs("nav", {
            className: "fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/95 backdrop-blur-sm shadow-sm",
            children: [e.jsxs("div", {
                className: "max-w-[1400px] mx-auto px-4 md:px-8 py-4 md:py-6 flex items-center justify-between",
                children: [e.jsx(i, {
                    to: "/",
                    className: "text-2xl md:text-3xl font-serif text-[#1B4332]",
                    children: "TERRA VITA"
                }), e.jsxs("div", {
                    className: "hidden md:flex items-center gap-12",
                    children: [e.jsx(i, {
                        to: "/",
                        className: "text-sm text-[#2D5F4C] hover:text-[#B87333] transition-colors whitespace-nowrap",
                        children: "Home"
                    }), e.jsx(i, {
                        to: "/about",
                        className: "text-sm text-[#2D5F4C] hover:text-[#B87333] transition-colors whitespace-nowrap",
                        children: "About"
                    }), e.jsx(i, {
                        to: "/products",
                        className: "text-sm text-[#2D5F4C] hover:text-[#B87333] transition-colors whitespace-nowrap",
                        children: "Products"
                    }), e.jsx(i, {
                        to: "/wholesale",
                        className: "text-sm text-[#2D5F4C] hover:text-[#B87333] transition-colors whitespace-nowrap",
                        children: "Wholesale"
                    }), e.jsx(i, {
                        to: "/contact",
                        className: "text-sm text-[#2D5F4C] hover:text-[#B87333] transition-colors whitespace-nowrap",
                        children: "Contact"
                    })]
                }), e.jsx("button", {
                    onClick: () => s(!a),
                    className: "md:hidden w-10 h-10 flex items-center justify-center text-[#1B4332] cursor-pointer",
                    "aria-label": "Toggle menu",
                    children: e.jsx("i", {
                        className: `${a ? "ri-close-line" : "ri-menu-line"} text-2xl`
                    })
                })]
            }), a && e.jsx("div", {
                className: "md:hidden bg-white border-t border-[#E8E4DF]",
                children: e.jsxs("div", {
                    className: "px-4 py-6 space-y-4",
                    children: [e.jsx(i, {
                        to: "/",
                        onClick: () => s(!1),
                        className: "block text-base text-[#2D5F4C] hover:text-[#B87333] transition-colors py-2",
                        children: "Home"
                    }), e.jsx(i, {
                        to: "/about",
                        onClick: () => s(!1),
                        className: "block text-base text-[#2D5F4C] hover:text-[#B87333] transition-colors py-2",
                        children: "About"
                    }), e.jsx(i, {
                        to: "/products",
                        onClick: () => s(!1),
                        className: "block text-base text-[#2D5F4C] hover:text-[#B87333] transition-colors py-2",
                        children: "Products"
                    }), e.jsx(i, {
                        to: "/wholesale",
                        onClick: () => s(!1),
                        className: "block text-base text-[#2D5F4C] hover:text-[#B87333] transition-colors py-2",
                        children: "Wholesale"
                    }), e.jsx(i, {
                        to: "/contact",
                        onClick: () => s(!1),
                        className: "block text-base text-[#2D5F4C] hover:text-[#B87333] transition-colors py-2",
                        children: "Contact"
                    })]
                })
            })]
        }), e.jsxs("section", {
            className: "pt-24 min-h-screen flex flex-col md:flex-row",
            children: [e.jsx("div", {
                className: "w-full md:w-[60%] bg-[#FAF8F5] flex items-center px-6 md:px-20 py-16 md:py-0",
                children: e.jsxs("div", {
                    className: "max-w-[700px]",
                    children: [e.jsx("p", {
                        className: "text-[11px] uppercase tracking-wider text-[#1B4332] mb-8 md:mb-12",
                        children: "TERRA VITA COLLECTION"
                    }), e.jsxs("h1", {
                        className: "font-serif text-5xl md:text-[84px] leading-[0.95] text-black mb-6 md:mb-8",
                        children: [e.jsx("span", {
                            className: "block",
                            children: "Premium Ingredients"
                        }), e.jsx("span", {
                            className: "block md:pl-5",
                            children: "for Exceptional"
                        }), e.jsx("span", {
                            className: "block md:pl-10",
                            children: "Kitchens"
                        })]
                    }), e.jsx("p", {
                        className: "text-lg text-[#5A5A5A] mb-12 md:mb-12 max-w-[500px] leading-relaxed",
                        children: "High-quality cooking oils and specialty pantry ingredients sourced for chefs, retailers, and home kitchens."
                    }), e.jsxs("div", {
                        className: "flex flex-col sm:flex-row gap-4",
                        children: [e.jsx(i, {
                            to: "/products",
                            className: "px-10 py-4 bg-[#1B4332] text-white rounded-full hover:bg-[#2D5F4C] transition-all duration-300 text-sm whitespace-nowrap cursor-pointer text-center",
                            children: "View Products"
                        }), e.jsx(i, {
                            to: "/wholesale",
                            className: "px-10 py-4 border-2 border-[#1B4332] text-[#1B4332] rounded-full hover:bg-[#1B4332] hover:text-white transition-all duration-300 text-sm whitespace-nowrap cursor-pointer text-center",
                            children: "Wholesale Inquiry"
                        })]
                    })]
                })
            }), e.jsxs("div", {
                className: "w-full md:w-[40%] relative overflow-hidden min-h-[400px] md:min-h-screen",
                children: [e.jsx("img", {
                    
                    alt: "Terra Vita Premium Products",
                    className: "w-full h-full object-cover"
                }), e.jsx("div", {
                    className: "absolute inset-0 bg-gradient-to-b from-[#B87333]/8 via-transparent to-[#B87333]/8"
                })]
            })]
        }), e.jsx("section", {
            className: "py-16 md:py-32 px-4 md:px-8",
            children: e.jsxs("div", {
                className: "max-w-[1400px] mx-auto",
                children: [e.jsxs("div", {
                    className: "mb-12 md:mb-16",
                    children: [e.jsx("p", {
                        className: "text-xs uppercase tracking-wider text-[#B87333] mb-4",
                        children: "EXPLORE BY CATEGORY"
                    }), e.jsx("h2", {
                        className: "font-serif text-3xl md:text-[56px] text-[#1B4332]",
                        children: "Our Collections"
                    })]
                }), e.jsx("div", {
                    className: "flex gap-6 overflow-x-auto pb-8 scrollbar-hide",
                    style: {
                        scrollbarWidth: "none"
                    },
                    children: c.map(t => e.jsxs(i, {
                        to: t.link,
                        className: "flex-shrink-0 w-[280px] md:w-[340px] h-[360px] md:h-[420px] bg-[#FAF8F5] border-2 border-[#E8E4DF] rounded-2xl overflow-hidden hover:shadow-lg hover:border-[#B87333] transition-all duration-300 cursor-pointer group",
                        children: [e.jsx("div", {
                            className: "w-full h-[280px] md:h-[340px] bg-white flex items-center justify-center p-6 md:p-8",
                            children: e.jsx("img", {
                                src: t.image,
                                alt: t.name,
                                className: "w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                            })
                        }), e.jsxs("div", {
                            className: "p-5 flex items-center justify-between",
                            children: [e.jsx("h3", {
                                className: "font-serif text-xl md:text-2xl text-[#1B4332]",
                                children: t.name
                            }), e.jsx("i", {
                                className: "ri-arrow-right-line text-xl text-[#B87333]"
                            })]
                        })]
                    }, t.id))
                })]
            })
        }), e.jsx("section", {
            className: "py-16 md:py-32 px-4 md:px-8 bg-white",
            "data-product-shop": !0,
            children: e.jsxs("div", {
                className: "max-w-[1400px] mx-auto",
                children: [e.jsxs("div", {
                    className: "mb-12 md:mb-16 text-center",
                    children: [e.jsx("p", {
                        className: "text-xs uppercase tracking-wider text-[#B87333] mb-4",
                        children: "FEATURED SELECTION"
                    }), e.jsx("h2", {
                        className: "font-serif text-3xl md:text-[56px] text-[#1B4332]",
                        children: "Premium Products"
                    })]
                }), e.jsxs("div", {
                    className: "grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8",
                    children: [e.jsxs("div", {
                        className: "lg:col-span-5 bg-white border border-[#E8E4DF] rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer",
                        children: [e.jsx("div", {
                            className: "h-[400px] md:h-[540px] bg-white flex items-center justify-center p-8 md:p-12",
                            children: e.jsx("img", {
                                src: r[0].image,
                                alt: r[0].name,
                                className: "w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                            })
                        }), e.jsxs("div", {
                            className: "border-t-2 border-[#B87333] p-6 md:p-8",
                            children: [e.jsx("h3", {
                                className: "font-serif text-2xl md:text-3xl text-[#1B4332] mb-2",
                                children: r[0].name
                            }), e.jsx("p", {
                                className: "text-sm md:text-base text-[#5A5A5A] mb-4",
                                children: r[0].description
                            }), e.jsx("p", {
                                className: "text-xl md:text-2xl font-bold text-[#1B4332]",
                                children: r[0].price
                            })]
                        })]
                    }), e.jsx("div", {
                        className: "lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8",
                        children: r.slice(1).map(t => e.jsxs("div", {
                            className: "bg-white border border-[#E8E4DF] rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer",
                            children: [e.jsx("div", {
                                className: "h-[258px] bg-white flex items-center justify-center p-6 md:p-8",
                                children: e.jsx("img", {
                                    src: t.image,
                                    alt: t.name,
                                    className: "w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                                })
                            }), e.jsxs("div", {
                                className: "border-t-2 border-[#B87333] p-6",
                                children: [e.jsx("h3", {
                                    className: "font-serif text-lg md:text-xl text-[#1B4332] mb-1",
                                    children: t.name
                                }), e.jsx("p", {
                                    className: "text-sm text-[#5A5A5A] mb-3",
                                    children: t.description
                                }), e.jsx("p", {
                                    className: "text-base md:text-lg font-bold text-[#1B4332]",
                                    children: t.price
                                })]
                            })]
                        }, t.id))
                    })]
                })]
            })
        }), e.jsx("section", {
            className: "py-20 md:py-40 px-4 md:px-8 bg-[#FAF8F5]",
            children: e.jsxs("div", {
                className: "max-w-[800px] mx-auto text-center",
                children: [e.jsx("p", {
                    className: "text-xs uppercase tracking-wider text-[#B87333] mb-8 md:mb-10",
                    children: "OUR STORY"
                }), e.jsxs("h2", {
                    className: "font-serif text-3xl md:text-5xl text-[#1B4332] mb-12 md:mb-20 leading-tight",
                    children: ["Crafted with Care,", e.jsx("br", {}), "Sourced with Integrity"]
                }), e.jsxs("div", {
                    className: "space-y-6 md:space-y-8 text-base md:text-lg text-[#5A5A5A] leading-relaxed max-w-[600px] mx-auto",
                    children: [e.jsx("p", {
                        children: "At Terra Vita, we believe exceptional cooking begins with exceptional ingredients. For over a decade, we've partnered with artisan producers and sustainable farms to bring you the finest oils, grains, and specialty foods."
                    }), e.jsx("p", {
                        children: "Every product in our collection is carefully selected for its quality, flavor, and the story behind its creation. From small family farms to certified organic producers, we work directly with suppliers who share our commitment to excellence."
                    }), e.jsx("p", {
                        children: "Whether you're a professional chef, a passionate home cook, or a retailer seeking premium products, Terra Vita delivers ingredients that elevate every dish and honor the craft of cooking."
                    })]
                }), e.jsx(i, {
                    to: "/about",
                    className: "inline-block mt-12 md:mt-16 px-10 py-4 border-2 border-[#1B4332] text-[#1B4332] rounded-full hover:bg-[#1B4332] hover:text-white transition-all duration-300 text-sm whitespace-nowrap cursor-pointer",
                    children: "Learn Our Process"
                })]
            })
        }), e.jsx("section", {
            className: "py-16 md:py-32 px-4 md:px-8 bg-white border-t border-[#E8E4DF]",
            children: e.jsx("div", {
                className: "max-w-[1400px] mx-auto",
                children: e.jsx("div", {
                    className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-0 md:divide-x divide-[#E8E4DF]",
                    children: d.map( (t, h) => e.jsxs("div", {
                        className: "px-6 md:px-12 text-center",
                        children: [e.jsx("div", {
                            className: "w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 md:mb-6 rounded-full border-2 border-[#B87333] bg-white flex items-center justify-center",
                            children: e.jsx("i", {
                                className: `${t.icon} text-2xl md:text-[32px] text-[#1B4332]`
                            })
                        }), e.jsx("h3", {
                            className: "text-lg md:text-xl font-bold text-[#1B4332] mb-3 md:mb-4",
                            children: t.title
                        }), e.jsx("p", {
                            className: "text-sm text-[#5A5A5A] leading-relaxed max-w-[200px] mx-auto",
                            children: t.description
                        })]
                    }, h))
                })
            })
        }), e.jsxs("section", {
            className: "flex flex-col md:flex-row min-h-[500px]",
            children: [e.jsx("div", {
                className: "w-full md:w-[55%] bg-[#1B4332] flex items-center justify-center px-6 md:px-20 py-16 md:py-0",
                children: e.jsxs("div", {
                    className: "max-w-[600px]",
                    children: [e.jsxs("h2", {
                        className: "font-serif text-4xl md:text-[64px] text-[#FAF8F5] leading-tight mb-6 md:mb-8",
                        children: ["Partner with", e.jsx("br", {}), "Terra Vita"]
                    }), e.jsx("p", {
                        className: "text-xl text-[#E8E4DF] mb-8 md:mb-12 leading-relaxed",
                        children: "Wholesale opportunities for restaurants, retailers, and distributors"
                    }), e.jsxs(i, {
                        to: "/wholesale",
                        className: "inline-flex items-center gap-3 px-10 py-4 bg-[#B87333] text-white rounded-full hover:bg-[#A0632D] transition-all duration-300 text-sm whitespace-nowrap cursor-pointer",
                        children: ["Become a Distributor", e.jsx("i", {
                            className: "ri-arrow-right-line text-lg"
                        })]
                    })]
                })
            }), e.jsx("div", {
                className: "w-full md:w-[45%] relative overflow-hidden min-h-[300px] md:min-h-[500px]",
                children: e.jsx("img", {
                    
                    alt: "Professional Kitchen",
                    className: "w-full h-full object-cover",
                    style: {
                        filter: "saturate(0.85)"
                    }
                })
            })]
        }), e.jsx("footer", {
            className: "bg-[#1A1A1A] text-[#FAF8F5] py-12 md:py-20 px-4 md:px-8",
            children: e.jsxs("div", {
                className: "max-w-[1400px] mx-auto",
                children: [e.jsxs("div", {
                    className: "grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-12 md:mb-16",
                    children: [e.jsxs("div", {
                        className: "md:col-span-4",
                        children: [e.jsx("h3", {
                            className: "font-serif text-3xl md:text-5xl mb-6 md:mb-10",
                            children: "TERRA VITA"
                        }), e.jsx("p", {
                            className: "text-sm md:text-base text-[#FAF8F5] leading-relaxed mb-8 md:mb-16 max-w-[280px]",
                            children: "Premium cooking oils and specialty pantry ingredients for exceptional kitchens across America."
                        }), e.jsxs("div", {
                            className: "flex gap-4",
                            children: [e.jsx("a", {
                                href: "https://instagram.com",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "w-10 h-10 rounded-full border-2 border-[#FAF8F5] flex items-center justify-center hover:bg-[#FAF8F5] hover:text-[#1A1A1A] transition-all duration-300 cursor-pointer",
                                children: e.jsx("i", {
                                    className: "ri-instagram-line text-lg"
                                })
                            }), e.jsx("a", {
                                href: "https://facebook.com",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "w-10 h-10 rounded-full border-2 border-[#FAF8F5] flex items-center justify-center hover:bg-[#FAF8F5] hover:text-[#1A1A1A] transition-all duration-300 cursor-pointer",
                                children: e.jsx("i", {
                                    className: "ri-facebook-line text-lg"
                                })
                            }), e.jsx("a", {
                                href: "https://linkedin.com",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "w-10 h-10 rounded-full border-2 border-[#FAF8F5] flex items-center justify-center hover:bg-[#FAF8F5] hover:text-[#1A1A1A] transition-all duration-300 cursor-pointer",
                                children: e.jsx("i", {
                                    className: "ri-linkedin-line text-lg"
                                })
                            }), e.jsx("a", {
                                href: "https://pinterest.com",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "w-10 h-10 rounded-full border-2 border-[#FAF8F5] flex items-center justify-center hover:bg-[#FAF8F5] hover:text-[#1A1A1A] transition-all duration-300 cursor-pointer",
                                children: e.jsx("i", {
                                    className: "ri-pinterest-line text-lg"
                                })
                            })]
                        })]
                    }), e.jsxs("div", {
                        className: "md:col-span-4 space-y-8 md:space-y-12",
                        children: [e.jsxs("div", {
                            children: [e.jsx("p", {
                                className: "text-xs uppercase tracking-wider text-[#B87333] mb-3",
                                children: "ADDRESS"
                            }), e.jsxs("p", {
                                className: "text-base text-[#FAF8F5]",
                                children: ["1250 Market Street", e.jsx("br", {}), "San Francisco, CA 94102"]
                            })]
                        }), e.jsxs("div", {
                            children: [e.jsx("p", {
                                className: "text-xs uppercase tracking-wider text-[#B87333] mb-3",
                                children: "PHONE"
                            }), e.jsx("p", {
                                className: "text-base text-[#FAF8F5]",
                                children: "(415) 555-0123"
                            })]
                        }), e.jsxs("div", {
                            children: [e.jsx("p", {
                                className: "text-xs uppercase tracking-wider text-[#B87333] mb-3",
                                children: "EMAIL"
                            }), e.jsx("p", {
                                className: "text-base text-[#FAF8F5]",
                                children: "hello@terravita.com"
                            })]
                        })]
                    }), e.jsx("div", {
                        className: "md:col-span-4",
                        children: e.jsxs("div", {
                            className: "bg-[#2A2A2A] rounded-xl p-6 md:p-8",
                            children: [e.jsx("h4", {
                                className: "font-serif text-xl md:text-2xl mb-4",
                                children: "Stay Connected"
                            }), e.jsx("p", {
                                className: "text-sm text-[#E8E4DF] mb-6",
                                children: "Subscribe to receive updates on new products and exclusive offers."
                            }), e.jsxs("form", {
                                onSubmit: m,
                                className: "space-y-4",
                                children: [e.jsx("input", {
                                    type: "email",
                                    value: o,
                                    onChange: t => l(t.target.value),
                                    placeholder: "Your email address",
                                    className: "w-full px-4 py-3 bg-[#1A1A1A] border border-[#3A3A3A] rounded-lg text-sm text-[#FAF8F5] placeholder-[#5A5A5A] focus:outline-none focus:border-[#B87333]",
                                    required: !0
                                }), e.jsx("button", {
                                    type: "submit",
                                    className: "w-full px-6 py-3 bg-[#B87333] text-white rounded-lg hover:bg-[#A0632D] transition-all duration-300 text-sm whitespace-nowrap cursor-pointer",
                                    children: "Subscribe"
                                })]
                            })]
                        })
                    })]
                }), e.jsxs("div", {
                    className: "pt-8 border-t border-[#333333] flex flex-col md:flex-row items-center justify-between gap-4",
                    children: [e.jsx("p", {
                        className: "text-sm text-[#FAF8F5]",
                        children: "© 2025 Terra Vita. All rights reserved."
                    }), e.jsxs("div", {
                        className: "flex flex-wrap gap-4 md:gap-8 justify-center",
                        children: [e.jsx("a", {
                            href: "/privacy",
                            className: "text-sm text-[#FAF8F5] hover:text-[#B87333] transition-colors cursor-pointer whitespace-nowrap",
                            children: "Privacy Policy"
                        }), e.jsx("a", {
                            href: "/terms",
                            className: "text-sm text-[#FAF8F5] hover:text-[#B87333] transition-colors cursor-pointer whitespace-nowrap",
                            children: "Terms of Service"
                        }), e.jsx("a", {
                            href: "/accessibility",
                            className: "text-sm text-[#FAF8F5] hover:text-[#B87333] transition-colors cursor-pointer whitespace-nowrap",
                            children: "Accessibility"
                        })]
                    })]
                })]
            })
        })]
    })
}
export {p as default};
//# sourceMappingURL=page-jr9XAKnM.js.map
