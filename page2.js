import {r as x, j as e, L as s} from "./index-sjX9BMjT.js";
function N() {
    const [m,l] = x.useState(!1)
      , [a,h] = x.useState({
        companyName: "",
        contactName: "",
        email: "",
        phone: "",
        businessType: "",
        monthlyVolume: "",
        message: ""
    })
      , [c,r] = x.useState("idle")
      , p = [{
        icon: "ri-price-tag-3-line",
        title: "Competitive Pricing",
        description: "Volume-based pricing tiers designed to maximize your margins"
    }, {
        icon: "ri-customer-service-2-line",
        title: "Dedicated Account Manager",
        description: "Personal support for ordering, logistics, and product questions"
    }, {
        icon: "ri-stack-line",
        title: "Flexible MOQ",
        description: "Minimum order quantities that work for businesses of all sizes"
    }, {
        icon: "ri-truck-line",
        title: "Fast Delivery",
        description: "Reliable shipping with expedited options for urgent orders"
    }]
      , u = [{
        title: "Restaurants & Chefs",
        image: "https://readdy.ai/api/search-image?query=professional%20chef%20in%20modern%20restaurant%20kitchen%20using%20premium%20olive%20oil%20for%20cooking%2C%20commercial%20kitchen%20environment%20with%20stainless%20steel%20equipment%2C%20natural%20lighting%2C%20culinary%20professional%20preparing%20gourmet%20dish%2C%20high-end%20restaurant%20setting%2C%20warm%20tones&width=600&height=400&seq=terravita-wholesale-restaurant-1&orientation=landscape",
        description: "Premium ingredients for culinary professionals who demand the best",
        points: ["Consistent quality and supply", "Custom packaging options", "Menu development support", "Seasonal product recommendations"]
    }, {
        title: "Specialty Retailers",
        image: "https://readdy.ai/api/search-image?query=upscale%20specialty%20food%20store%20interior%20with%20premium%20cooking%20oils%20displayed%20on%20wooden%20shelves%2C%20boutique%20grocery%20store%20aesthetic%2C%20natural%20lighting%2C%20elegant%20product%20presentation%2C%20gourmet%20food%20retail%20environment%2C%20warm%20inviting%20atmosphere&width=600&height=400&seq=terravita-wholesale-retail-2&orientation=landscape",
        description: "Curated products that elevate your store's premium offerings",
        points: ["Private label opportunities", "Marketing materials provided", "Staff training and education", "Exclusive product access"]
    }, {
        title: "Distributors",
        image: "https://readdy.ai/api/search-image?query=modern%20food%20distribution%20warehouse%20with%20organized%20inventory%20of%20premium%20products%2C%20professional%20logistics%20facility%2C%20clean%20industrial%20environment%2C%20efficient%20storage%20systems%2C%20commercial%20food%20distribution%20center%2C%20bright%20lighting&width=600&height=400&seq=terravita-wholesale-distributor-3&orientation=landscape",
        description: "Reliable partnership for regional and national distribution",
        points: ["Scalable order volumes", "Flexible delivery schedules", "Co-marketing opportunities", "Territory protection options"]
    }]
      , g = [{
        name: "Cooking Oils",
        image: "https://readdy.ai/api/search-image?query=premium%20extra%20virgin%20olive%20oil%20bottle%20on%20pure%20white%20background%20with%20soft%20natural%20shadow%2C%20minimalist%20product%20photography%2C%20high-end%20food%20packaging%20design%2C%20professional%20studio%20lighting%2C%20clean%20and%20elegant%20composition%2C%20sophisticated%20branding%2C%20artisanal%20quality&width=340&height=340&seq=terravita-oil-wholesale-1&orientation=squarish",
        bulkSizes: "Available in 1L, 3L, 5L, and bulk containers"
    }, {
        name: "Premium Sugars",
        image: "https://readdy.ai/api/search-image?query=elegant%20glass%20jar%20filled%20with%20organic%20raw%20cane%20sugar%20crystals%20on%20pure%20white%20background%2C%20minimalist%20product%20photography%2C%20premium%20food%20packaging%2C%20natural%20crystalline%20texture%20visible%2C%20soft%20studio%20lighting%2C%20clean%20composition%2C%20artisanal%20quality&width=340&height=340&seq=terravita-sugar-wholesale-2&orientation=squarish",
        bulkSizes: "Available in 2kg, 5kg, and 25kg bags"
    }, {
        name: "Grains & Staples",
        image: "https://readdy.ai/api/search-image?query=premium%20linen%20bag%20with%20organic%20quinoa%20grains%20on%20pure%20white%20background%2C%20minimalist%20product%20photography%2C%20artisanal%20food%20packaging%2C%20natural%20fabric%20texture%2C%20soft%20studio%20lighting%2C%20clean%20elegant%20composition%2C%20high-end%20grocery%20branding&width=340&height=340&seq=terravita-grains-wholesale-3&orientation=squarish",
        bulkSizes: "Available in 5kg, 10kg, and 25kg bags"
    }, {
        name: "Fresh Produce",
        image: "https://readdy.ai/api/search-image?query=organic%20fresh%20herbs%20and%20vegetables%20arranged%20elegantly%20on%20pure%20white%20background%2C%20minimalist%20food%20photography%2C%20premium%20produce%20display%2C%20natural%20colors%2C%20soft%20studio%20lighting%2C%20clean%20composition%2C%20farm-to-table%20aesthetic%2C%20artisanal%20quality&width=340&height=340&seq=terravita-produce-wholesale-4&orientation=squarish",
        bulkSizes: "Custom orders and seasonal availability"
    }, {
        name: "Foodservice Solutions",
        image: "https://readdy.ai/api/search-image?query=professional%20bulk%20food%20packaging%20containers%20on%20pure%20white%20background%2C%20minimalist%20product%20photography%2C%20commercial%20foodservice%20quality%2C%20premium%20restaurant%20supply%2C%20clean%20studio%20lighting%2C%20elegant%20composition%2C%20industrial%20yet%20refined%20aesthetic&width=340&height=340&seq=terravita-bulk-wholesale-5&orientation=squarish",
        bulkSizes: "Bulk containers and custom packaging"
    }]
      , b = [{
        quote: "Terra Vita has been our trusted supplier for three years. Their olive oils are exceptional, and their service is always reliable.",
        author: "Chef Maria Rodriguez",
        business: "Bella Vista Restaurant, San Francisco"
    }, {
        quote: "The quality of their products and the flexibility of their ordering system make Terra Vita our go-to wholesale partner.",
        author: "David Chen",
        business: "Gourmet Pantry Stores, California"
    }, {
        quote: "Working with Terra Vita has elevated our product offerings. Our customers love the premium quality and unique selections.",
        author: "Sarah Thompson",
        business: "Artisan Foods Distribution"
    }]
      , o = t => {
        const {name: i, value: d} = t.target;
        h(n => ({
            ...n,
            [i]: d
        }))
    }
      , f = async t => {
        t.preventDefault(),
        r("submitting");
        try {
            const i = new URLSearchParams;
            Object.entries(a).forEach( ([n,j]) => {
                i.append(n, j)
            }
            ),
            (await fetch("https://readdy.ai/api/form/d6ramoma739gopmlhir0", {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                body: i.toString()
            })).ok ? (r("success"),
            h({
                companyName: "",
                contactName: "",
                email: "",
                phone: "",
                businessType: "",
                monthlyVolume: "",
                message: ""
            }),
            setTimeout( () => r("idle"), 5e3)) : (r("error"),
            setTimeout( () => r("idle"), 5e3))
        } catch {
            r("error"),
            setTimeout( () => r("idle"), 5e3)
        }
    }
    ;
    return e.jsxs("div", {
        className: "min-h-screen bg-[#FFFBF5]",
        children: [e.jsxs("nav", {
            className: "fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/95 backdrop-blur-sm shadow-sm",
            children: [e.jsxs("div", {
                className: "max-w-[1400px] mx-auto px-4 md:px-8 py-4 md:py-6 flex items-center justify-between",
                children: [e.jsx(s, {
                    to: "/",
                    className: "text-2xl md:text-3xl font-serif text-[#1B4332]",
                    children: "TERRA VITA"
                }), e.jsxs("div", {
                    className: "hidden md:flex items-center gap-12",
                    children: [e.jsx(s, {
                        to: "/",
                        className: "text-sm text-[#2D5F4C] hover:text-[#B87333] transition-colors whitespace-nowrap",
                        children: "Home"
                    }), e.jsx(s, {
                        to: "/about",
                        className: "text-sm text-[#2D5F4C] hover:text-[#B87333] transition-colors whitespace-nowrap",
                        children: "About"
                    }), e.jsx(s, {
                        to: "/products",
                        className: "text-sm text-[#2D5F4C] hover:text-[#B87333] transition-colors whitespace-nowrap",
                        children: "Products"
                    }), e.jsx(s, {
                        to: "/wholesale",
                        className: "text-sm text-[#2D5F4C] hover:text-[#B87333] transition-colors whitespace-nowrap",
                        children: "Wholesale"
                    }), e.jsx(s, {
                        to: "/contact",
                        className: "text-sm text-[#2D5F4C] hover:text-[#B87333] transition-colors whitespace-nowrap",
                        children: "Contact"
                    })]
                }), e.jsx("button", {
                    onClick: () => l(!m),
                    className: "md:hidden w-10 h-10 flex items-center justify-center text-[#1B4332] cursor-pointer",
                    "aria-label": "Toggle menu",
                    children: e.jsx("i", {
                        className: `${m ? "ri-close-line" : "ri-menu-line"} text-2xl`
                    })
                })]
            }), m && e.jsx("div", {
                className: "md:hidden bg-white border-t border-[#E8E4DF]",
                children: e.jsxs("div", {
                    className: "px-4 py-6 space-y-4",
                    children: [e.jsx(s, {
                        to: "/",
                        onClick: () => l(!1),
                        className: "block text-base text-[#2D5F4C] hover:text-[#B87333] transition-colors py-2",
                        children: "Home"
                    }), e.jsx(s, {
                        to: "/about",
                        onClick: () => l(!1),
                        className: "block text-base text-[#2D5F4C] hover:text-[#B87333] transition-colors py-2",
                        children: "About"
                    }), e.jsx(s, {
                        to: "/products",
                        onClick: () => l(!1),
                        className: "block text-base text-[#2D5F4C] hover:text-[#B87333] transition-colors py-2",
                        children: "Products"
                    }), e.jsx(s, {
                        to: "/wholesale",
                        onClick: () => l(!1),
                        className: "block text-base text-[#2D5F4C] hover:text-[#B87333] transition-colors py-2",
                        children: "Wholesale"
                    }), e.jsx(s, {
                        to: "/contact",
                        onClick: () => l(!1),
                        className: "block text-base text-[#2D5F4C] hover:text-[#B87333] transition-colors py-2",
                        children: "Contact"
                    })]
                })
            })]
        }), e.jsxs("section", {
            className: "pt-24 md:pt-32 min-h-[600px] md:min-h-[700px] relative overflow-hidden",
            children: [e.jsx("img", {
               
                alt: "Wholesale Partnership",
                className: "absolute inset-0 w-full h-full object-cover"
            }), e.jsx("div", {
                className: "absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/50"
            }), e.jsx("div", {
                className: "relative z-10 max-w-[1400px] mx-auto px-4 md:px-8 h-full flex items-center min-h-[600px] md:min-h-[700px]",
                children: e.jsxs("div", {
                    className: "max-w-[700px]",
                    children: [e.jsx("p", {
                        className: "text-[10px] md:text-[11px] uppercase tracking-wider text-white/90 mb-6 md:mb-8",
                        children: "WHOLESALE PARTNERSHIP"
                    }), e.jsxs("h1", {
                        className: "font-serif text-4xl md:text-[72px] leading-tight text-white mb-6 md:mb-8",
                        children: ["Partner with", e.jsx("br", {}), "Terra Vita"]
                    }), e.jsx("p", {
                        className: "text-base md:text-xl text-white/90 mb-8 md:mb-12 max-w-[600px] leading-relaxed",
                        children: "Join our network of restaurants, retailers, and distributors who trust Terra Vita for premium cooking oils and specialty ingredients."
                    }), e.jsxs("div", {
                        className: "flex flex-col sm:flex-row gap-4",
                        children: [e.jsx("a", {
                            href: "#inquiry-form",
                            className: "px-8 md:px-10 py-3 md:py-4 bg-[#B87333] text-white rounded-full hover:bg-[#A0632D] transition-all duration-300 text-sm text-center whitespace-nowrap cursor-pointer",
                            children: "Apply Now"
                        }), e.jsx("a", {
                            href: "#categories",
                            className: "px-8 md:px-10 py-3 md:py-4 border-2 border-white text-white rounded-full hover:bg-white hover:text-[#1B4332] transition-all duration-300 text-sm text-center whitespace-nowrap cursor-pointer",
                            children: "Download Catalog"
                        })]
                    })]
                })
            })]
        }), e.jsx("section", {
            className: "py-16 md:py-32 px-4 md:px-8 bg-white",
            children: e.jsxs("div", {
                className: "max-w-[1400px] mx-auto",
                children: [e.jsxs("div", {
                    className: "text-center mb-12 md:mb-16",
                    children: [e.jsx("p", {
                        className: "text-xs uppercase tracking-wider text-[#B87333] mb-4",
                        children: "WHY PARTNER WITH US"
                    }), e.jsx("h2", {
                        className: "font-serif text-3xl md:text-[56px] text-[#1B4332]",
                        children: "Wholesale Benefits"
                    })]
                }), e.jsx("div", {
                    className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8",
                    children: p.map( (t, i) => e.jsxs("div", {
                        className: "bg-[#FAF8F5] border-2 border-[#E8E4DF] rounded-2xl p-6 md:p-8 text-center hover:border-[#B87333] transition-all duration-300",
                        children: [e.jsx("div", {
                            className: "w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 md:mb-6 rounded-full border-2 border-[#B87333] bg-white flex items-center justify-center",
                            children: e.jsx("i", {
                                className: `${t.icon} text-2xl md:text-[32px] text-[#1B4332]`
                            })
                        }), e.jsx("h3", {
                            className: "text-lg md:text-xl font-bold text-[#1B4332] mb-3 md:mb-4",
                            children: t.title
                        }), e.jsx("p", {
                            className: "text-sm text-[#5A5A5A] leading-relaxed",
                            children: t.description
                        })]
                    }, i))
                })]
            })
        }), e.jsx("section", {
            className: "py-16 md:py-32 px-4 md:px-8 bg-[#FAF8F5]",
            children: e.jsxs("div", {
                className: "max-w-[1400px] mx-auto",
                children: [e.jsxs("div", {
                    className: "text-center mb-12 md:mb-16",
                    children: [e.jsx("p", {
                        className: "text-xs uppercase tracking-wider text-[#B87333] mb-4",
                        children: "WHO WE SERVE"
                    }), e.jsx("h2", {
                        className: "font-serif text-3xl md:text-[56px] text-[#1B4332]",
                        children: "Partner Types"
                    })]
                }), e.jsx("div", {
                    className: "grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8",
                    children: u.map( (t, i) => e.jsxs("div", {
                        className: "bg-white border-2 border-[#E8E4DF] rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300",
                        children: [e.jsx("div", {
                            className: "h-[250px] md:h-[300px] overflow-hidden",
                            children: e.jsx("img", {
                                src: t.image,
                                alt: t.title,
                                className: "w-full h-full object-cover"
                            })
                        }), e.jsxs("div", {
                            className: "p-6 md:p-8",
                            children: [e.jsx("h3", {
                                className: "font-serif text-2xl md:text-3xl text-[#1B4332] mb-3 md:mb-4",
                                children: t.title
                            }), e.jsx("p", {
                                className: "text-sm md:text-base text-[#5A5A5A] mb-4 md:mb-6 leading-relaxed",
                                children: t.description
                            }), e.jsx("ul", {
                                className: "space-y-2 md:space-y-3",
                                children: t.points.map( (d, n) => e.jsxs("li", {
                                    className: "flex items-start gap-3",
                                    children: [e.jsx("i", {
                                        className: "ri-checkbox-circle-fill text-[#B87333] text-lg flex-shrink-0 mt-0.5"
                                    }), e.jsx("span", {
                                        className: "text-sm text-[#5A5A5A]",
                                        children: d
                                    })]
                                }, n))
                            })]
                        })]
                    }, i))
                })]
            })
        }), e.jsx("section", {
            id: "categories",
            className: "py-16 md:py-32 px-4 md:px-8 bg-white",
            children: e.jsxs("div", {
                className: "max-w-[1400px] mx-auto",
                children: [e.jsxs("div", {
                    className: "text-center mb-12 md:mb-16",
                    children: [e.jsx("p", {
                        className: "text-xs uppercase tracking-wider text-[#B87333] mb-4",
                        children: "WHOLESALE CATALOG"
                    }), e.jsx("h2", {
                        className: "font-serif text-3xl md:text-[56px] text-[#1B4332] mb-4 md:mb-6",
                        children: "Available Categories"
                    }), e.jsx("p", {
                        className: "text-base md:text-lg text-[#5A5A5A] max-w-[600px] mx-auto",
                        children: "All products available in bulk quantities with competitive wholesale pricing"
                    })]
                }), e.jsx("div", {
                    className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6",
                    children: g.map( (t, i) => e.jsxs("div", {
                        className: "bg-[#FAF8F5] border-2 border-[#E8E4DF] rounded-2xl overflow-hidden hover:shadow-lg hover:border-[#B87333] transition-all duration-300",
                        children: [e.jsx("div", {
                            className: "h-[280px] bg-white flex items-center justify-center p-6",
                            children: e.jsx("img", {
                                src: t.image,
                                alt: t.name,
                                className: "w-full h-full object-contain"
                            })
                        }), e.jsxs("div", {
                            className: "p-5",
                            children: [e.jsx("h3", {
                                className: "font-serif text-xl text-[#1B4332] mb-2",
                                children: t.name
                            }), e.jsx("p", {
                                className: "text-xs text-[#5A5A5A]",
                                children: t.bulkSizes
                            })]
                        })]
                    }, i))
                })]
            })
        }), e.jsx("section", {
            id: "inquiry-form",
            className: "py-16 md:py-32 px-4 md:px-8 bg-[#FAF8F5]",
            children: e.jsxs("div", {
                className: "max-w-[800px] mx-auto",
                children: [e.jsxs("div", {
                    className: "text-center mb-12",
                    children: [e.jsx("p", {
                        className: "text-xs uppercase tracking-wider text-[#B87333] mb-4",
                        children: "GET STARTED"
                    }), e.jsx("h2", {
                        className: "font-serif text-3xl md:text-[56px] text-[#1B4332] mb-4",
                        children: "Wholesale Inquiry"
                    }), e.jsx("p", {
                        className: "text-base md:text-lg text-[#5A5A5A]",
                        children: "Fill out the form below and our team will contact you within 24 hours"
                    })]
                }), e.jsxs("form", {
                    id: "wholesale-inquiry-form",
                    "": !0,
                    onSubmit: f,
                    className: "bg-white border-2 border-[#E8E4DF] rounded-2xl p-6 md:p-10 space-y-6",
                    children: [e.jsxs("div", {
                        className: "grid grid-cols-1 md:grid-cols-2 gap-6",
                        children: [e.jsxs("div", {
                            children: [e.jsx("label", {
                                htmlFor: "companyName",
                                className: "block text-sm font-medium text-[#1B4332] mb-2",
                                children: "Company Name *"
                            }), e.jsx("input", {
                                type: "text",
                                id: "companyName",
                                name: "companyName",
                                value: a.companyName,
                                onChange: o,
                                required: !0,
                                className: "w-full px-4 py-3 border-2 border-[#E8E4DF] rounded-lg text-sm text-[#1B4332] focus:outline-none focus:border-[#B87333] transition-colors"
                            })]
                        }), e.jsxs("div", {
                            children: [e.jsx("label", {
                                htmlFor: "contactName",
                                className: "block text-sm font-medium text-[#1B4332] mb-2",
                                children: "Contact Name *"
                            }), e.jsx("input", {
                                type: "text",
                                id: "contactName",
                                name: "contactName",
                                value: a.contactName,
                                onChange: o,
                                required: !0,
                                className: "w-full px-4 py-3 border-2 border-[#E8E4DF] rounded-lg text-sm text-[#1B4332] focus:outline-none focus:border-[#B87333] transition-colors"
                            })]
                        })]
                    }), e.jsxs("div", {
                        className: "grid grid-cols-1 md:grid-cols-2 gap-6",
                        children: [e.jsxs("div", {
                            children: [e.jsx("label", {
                                htmlFor: "email",
                                className: "block text-sm font-medium text-[#1B4332] mb-2",
                                children: "Email Address *"
                            }), e.jsx("input", {
                                type: "email",
                                id: "email",
                                name: "email",
                                value: a.email,
                                onChange: o,
                                required: !0,
                                className: "w-full px-4 py-3 border-2 border-[#E8E4DF] rounded-lg text-sm text-[#1B4332] focus:outline-none focus:border-[#B87333] transition-colors"
                            })]
                        }), e.jsxs("div", {
                            children: [e.jsx("label", {
                                htmlFor: "phone",
                                className: "block text-sm font-medium text-[#1B4332] mb-2",
                                children: "Phone Number *"
                            }), e.jsx("input", {
                                type: "tel",
                                id: "phone",
                                name: "phone",
                                value: a.phone,
                                onChange: o,
                                required: !0,
                                className: "w-full px-4 py-3 border-2 border-[#E8E4DF] rounded-lg text-sm text-[#1B4332] focus:outline-none focus:border-[#B87333] transition-colors"
                            })]
                        })]
                    }), e.jsxs("div", {
                        className: "grid grid-cols-1 md:grid-cols-2 gap-6",
                        children: [e.jsxs("div", {
                            children: [e.jsx("label", {
                                htmlFor: "businessType",
                                className: "block text-sm font-medium text-[#1B4332] mb-2",
                                children: "Business Type *"
                            }), e.jsxs("select", {
                                id: "businessType",
                                name: "businessType",
                                value: a.businessType,
                                onChange: o,
                                required: !0,
                                className: "w-full px-4 py-3 border-2 border-[#E8E4DF] rounded-lg text-sm text-[#1B4332] focus:outline-none focus:border-[#B87333] transition-colors cursor-pointer",
                                children: [e.jsx("option", {
                                    value: "",
                                    children: "Select business type"
                                }), e.jsx("option", {
                                    value: "restaurant",
                                    children: "Restaurant / Chef"
                                }), e.jsx("option", {
                                    value: "retailer",
                                    children: "Specialty Retailer"
                                }), e.jsx("option", {
                                    value: "distributor",
                                    children: "Distributor"
                                }), e.jsx("option", {
                                    value: "other",
                                    children: "Other"
                                })]
                            })]
                        }), e.jsxs("div", {
                            children: [e.jsx("label", {
                                htmlFor: "monthlyVolume",
                                className: "block text-sm font-medium text-[#1B4332] mb-2",
                                children: "Estimated Monthly Volume"
                            }), e.jsx("input", {
                                type: "text",
                                id: "monthlyVolume",
                                name: "monthlyVolume",
                                value: a.monthlyVolume,
                                onChange: o,
                                placeholder: "e.g., 100 units",
                                className: "w-full px-4 py-3 border-2 border-[#E8E4DF] rounded-lg text-sm text-[#1B4332] placeholder-[#A0A0A0] focus:outline-none focus:border-[#B87333] transition-colors"
                            })]
                        })]
                    }), e.jsxs("div", {
                        children: [e.jsx("label", {
                            htmlFor: "message",
                            className: "block text-sm font-medium text-[#1B4332] mb-2",
                            children: "Message"
                        }), e.jsx("textarea", {
                            id: "message",
                            name: "message",
                            value: a.message,
                            onChange: o,
                            rows: 5,
                            maxLength: 500,
                            placeholder: "Tell us about your business and wholesale needs...",
                            className: "w-full px-4 py-3 border-2 border-[#E8E4DF] rounded-lg text-sm text-[#1B4332] placeholder-[#A0A0A0] focus:outline-none focus:border-[#B87333] transition-colors resize-none"
                        }), e.jsx("p", {
                            className: "text-xs text-[#5A5A5A] mt-2",
                            children: "Maximum 500 characters"
                        })]
                    }), c === "success" && e.jsx("div", {
                        className: "bg-green-50 border-2 border-green-200 rounded-lg p-4 text-center",
                        children: e.jsx("p", {
                            className: "text-sm text-green-800",
                            children: "Thank you! Your inquiry has been submitted successfully. We'll contact you within 24 hours."
                        })
                    }), c === "error" && e.jsx("div", {
                        className: "bg-red-50 border-2 border-red-200 rounded-lg p-4 text-center",
                        children: e.jsx("p", {
                            className: "text-sm text-red-800",
                            children: "Sorry, there was an error submitting your inquiry. Please try again."
                        })
                    }), e.jsx("button", {
                        type: "submit",
                        disabled: c === "submitting",
                        className: "w-full px-8 py-4 bg-[#1B4332] text-white rounded-full hover:bg-[#2D5F4C] transition-all duration-300 text-sm font-medium whitespace-nowrap cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
                        children: c === "submitting" ? "Submitting..." : "Submit Inquiry"
                    })]
                })]
            })
        }), e.jsx("section", {
            className: "py-16 md:py-32 px-4 md:px-8 bg-white",
            children: e.jsxs("div", {
                className: "max-w-[1400px] mx-auto",
                children: [e.jsxs("div", {
                    className: "text-center mb-12 md:mb-16",
                    children: [e.jsx("p", {
                        className: "text-xs uppercase tracking-wider text-[#B87333] mb-4",
                        children: "TRUSTED PARTNERS"
                    }), e.jsx("h2", {
                        className: "font-serif text-3xl md:text-[56px] text-[#1B4332]",
                        children: "What Our Partners Say"
                    })]
                }), e.jsx("div", {
                    className: "grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8",
                    children: b.map( (t, i) => e.jsxs("div", {
                        className: "bg-[#FAF8F5] border-2 border-[#E8E4DF] rounded-2xl p-6 md:p-8",
                        children: [e.jsx("i", {
                            className: "ri-double-quotes-l text-4xl md:text-5xl text-[#B87333] mb-4 md:mb-6 block"
                        }), e.jsx("p", {
                            className: "text-base md:text-lg text-[#1B4332] mb-6 md:mb-8 leading-relaxed italic",
                            children: t.quote
                        }), e.jsxs("div", {
                            className: "border-t-2 border-[#E8E4DF] pt-4 md:pt-6",
                            children: [e.jsx("p", {
                                className: "font-bold text-[#1B4332] mb-1",
                                children: t.author
                            }), e.jsx("p", {
                                className: "text-sm text-[#5A5A5A]",
                                children: t.business
                            })]
                        })]
                    }, i))
                })]
            })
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
                                className: "text-sm md:text-base text-[#FAF8F5]",
                                children: ["1250 Market Street", e.jsx("br", {}), "San Francisco, CA 94102"]
                            })]
                        }), e.jsxs("div", {
                            children: [e.jsx("p", {
                                className: "text-xs uppercase tracking-wider text-[#B87333] mb-3",
                                children: "PHONE"
                            }), e.jsx("p", {
                                className: "text-sm md:text-base text-[#FAF8F5]",
                                children: "(415) 555-0123"
                            })]
                        }), e.jsxs("div", {
                            children: [e.jsx("p", {
                                className: "text-xs uppercase tracking-wider text-[#B87333] mb-3",
                                children: "EMAIL"
                            }), e.jsx("p", {
                                className: "text-sm md:text-base text-[#FAF8F5]",
                                children: "hello@terravita.com"
                            })]
                        })]
                    }), e.jsx("div", {
                        className: "md:col-span-4",
                        children: e.jsxs("div", {
                            className: "bg-[#2A2A2A] rounded-xl p-6 md:p-8",
                            children: [e.jsx("h4", {
                                className: "font-serif text-xl md:text-2xl mb-4",
                                children: "Quick Links"
                            }), e.jsxs("div", {
                                className: "space-y-3",
                                children: [e.jsx(s, {
                                    to: "/",
                                    className: "block text-sm text-[#E8E4DF] hover:text-[#B87333] transition-colors",
                                    children: "Home"
                                }), e.jsx(s, {
                                    to: "/about",
                                    className: "block text-sm text-[#E8E4DF] hover:text-[#B87333] transition-colors",
                                    children: "About"
                                }), e.jsx(s, {
                                    to: "/products",
                                    className: "block text-sm text-[#E8E4DF] hover:text-[#B87333] transition-colors",
                                    children: "Products"
                                }), e.jsx(s, {
                                    to: "/wholesale",
                                    className: "block text-sm text-[#E8E4DF] hover:text-[#B87333] transition-colors",
                                    children: "Wholesale"
                                }), e.jsx(s, {
                                    to: "/contact",
                                    className: "block text-sm text-[#E8E4DF] hover:text-[#B87333] transition-colors",
                                    children: "Contact"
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
export {N as default};
//# sourceMappingURL=page-wHF2u6PD.js.map
