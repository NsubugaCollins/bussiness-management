package com.ojpromotions.config;

import com.ojpromotions.entity.*;
import com.ojpromotions.repository.AppointmentRepository;
import com.ojpromotions.repository.BookingRepository;
import com.ojpromotions.repository.ServiceRepository;
import com.ojpromotions.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

/**
 * Automatically seeds the MySQL database `OJPromotions` with the 12 core OJ PROMOTIONS
 * business service verticals, default admin account, and sample bookings/appointments on initial startup.
 */
@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final ServiceRepository serviceRepository;
    private final BookingRepository bookingRepository;
    private final AppointmentRepository appointmentRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(String... args) {
        if (userRepository.count() == 0) {
            seedUsers();
        }
        if (serviceRepository.count() == 0) {
            seedServices();
        }
        if (bookingRepository.count() == 0) {
            seedBookings();
        }
        if (appointmentRepository.count() == 0) {
            seedAppointments();
        }
    }

    private void seedUsers() {
        // Seed default Admin
        User admin = User.builder()
                .username("admin")
                .email("admin@ojpromotions.com")
                .password(passwordEncoder.encode("AdminPass123!"))
                .role(Role.ROLE_ADMIN)
                .build();
        userRepository.save(admin);

        // Seed default User
        User defaultUser = User.builder()
                .username("client")
                .email("client@ojpromotions.com")
                .password(passwordEncoder.encode("ClientPass123!"))
                .role(Role.ROLE_USER)
                .build();
        userRepository.save(defaultUser);
    }

    private void seedServices() {
        List<Service> services = List.of(
            createService("Turnkey Event Management & Brand Activation", ServiceCategory.EVENT_MANAGEMENT, "Event Management & Activation", "Megaphone",
                "End-to-end concept design, experiential activation, crowd flow, and stage execution.",
                "We take complete control of your corporate event, concert, product launch, or brand activation. Our expert production directors coordinate artist logistics, security, protocol, layout aesthetics, and live crowd engagement.",
                "Comprehensive Event Masterplan & 3D Site Renderings|Protocol, Ushering & Experiential Brand Ambassadors|Permits, Licensing & Health & Safety Compliance|Live Stage Direction & Timekeeping Management",
                1500.0, "per event project", "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80", true, "Popular Choice"),

            createService("Concert & Arena Line Array Sound System", ServiceCategory.SOUND_SYSTEM, "Sound System Hire", "Volume2",
                "Stadia-grade active line array sound systems with digital mixing racks and wireless mics.",
                "Crystal clear high-fidelity audio engineered for crowds from 200 to 20,000+. Includes high-output dual 18\" subwoofers, precision line array tops, Allen & Heath / Behringer digital mixers, and Sennheiser/Shure wireless mic arrays.",
                "Active Dual 18\" Subwoofers & 12\" Line Array Tops|32-Channel Digital Stage Box & Mixing Console|Shure ULXD Wireless Handheld & Lapel Mics|Dedicated Acoustic Tuning & FOH Audio Engineers",
                800.0, "per day hire", "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80", true, "High Impact"),

            createService("Corporate & Acoustic Indoor PA Systems", ServiceCategory.SOUND_SYSTEM, "Sound System Hire", "Radio",
                "Sleek, low-profile PA setups ideal for conferences, AGMs, weddings, and awards nights.",
                "Designed for speech clarity and smooth background music without visual clutter. Complete with feedback suppressors, bluetooth audio routing, and wireless presenter pods.",
                "Ultra-compact Column Array Speakers|Feedback Suppression & DSP Audio Processing|Seamless Multi-Zone Volume Control|Discreet Wiring & Clean Aesthetic Setup",
                350.0, "per day hire", "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80", false, null),

            createService("Modular Stage Construction & Trussing Rig", ServiceCategory.STAGE_LIGHTING, "Stage & Lighting Services", "Layers",
                "Heavy-duty aluminum goalpost/roof truss rigs with custom wooden/skirted stage decking.",
                "Sturdy, certified modular staging customized to any height and dimensions. Built with anti-slip deck coating, heavy-duty safety railings, stairs, and structural roof trussing.",
                "Heavy-Duty Aluminum Box Truss Structure (12x8m / Custom)|Height Adjustable Decking (0.5m to 2.0m)|Black Heavyweight Pleated Stage Skirting|Ramp Access & Safety Railings Included",
                650.0, "per event build", "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=800&q=80", true, null),

            createService("Intelligent Concert & Architectural Lighting", ServiceCategory.STAGE_LIGHTING, "Stage & Lighting Services", "Zap",
                "DMX controlled beam/spot moving heads, hazers, LED uplighters, and CO2 jet effects.",
                "Transform any venue into a dynamic light show. Controlled via Avolites / MA Lighting console with custom programmed light sequences synced to your event schedule.",
                "Beam 350W & Spot 300W Moving Heads|High-Power Wireless Battery LED Mood Uplighters|Hazer Machines & Special FX Jets|Professional Lighting Designer & Console Operator",
                500.0, "per day hire", "https://images.unsplash.com/photo-1508997449629-303059a039c0?auto=format&fit=crop&w=800&q=80", false, null),

            createService("Indoor & Outdoor P2.9 High-Res LED Video Wall", ServiceCategory.SCREENS_PROJECTOR, "Screens & Projector Hire", "Tv",
                "Ultra-bright seamless LED video screens with seamless video processing and aspect ratios.",
                "Stunning visual clarity even in direct sunlight. Perfect for main stage backdrops, live camera feeds, sponsor loops, and multi-window presentation broadcasting.",
                "P2.9mm Fine Pixel Pitch (Indoor & Outdoor Waterproof)|Novastar 4K Video Processor & Seamless Switcher|Custom Rigging (Flown or Ground Supported)|Live Camera Feed Integration (HD SDI / HDMI)",
                900.0, "per day hire", "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80", true, "Best Visuals"),

            createService("High-Lumen Laser Projectors & Fast-Fold Screens", ServiceCategory.SCREENS_PROJECTOR, "Screens & Projector Hire", "Monitor",
                "10,000+ ANSI lumen laser projectors with dual front/rear projection screens.",
                "High-contrast 4K laser projection solutions for breakout rooms, keynotes, and gala dinners. Reliable setup with backup media servers and HDMI extenders.",
                "10,000+ ANSI Lumen Laser Projectors|150\" to 220\" Fast-Fold Dual-Fabric Projection Screens|Wireless ClickShare Presenter Dongles|HDMI Signal Distribution Racks",
                300.0, "per day hire", "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80", false, null),

            createService("Temporary Event Power & Generator Distribution", ServiceCategory.ELECTRICAL, "Electrical Installations & Repair", "Power",
                "Ultra-silent diesel power generators (45kVA to 250kVA) with certified 3-phase distros.",
                "Ensure zero downtime for your high-stakes event. Includes heavy-duty rubber cable ramps, three-phase distribution boards, and automatic transfer switches.",
                "Super Silent 100kVA Sound-Proof Generator|Certified Master Distribution Boards & Breakers|Heavy-Duty Cable Protectors & Yellow Jacket Ramps|Licensed On-Site Electrical Engineers",
                450.0, "per event day", "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80", false, null),

            createService("Commercial & Domestic Electrical Repair & Wiring", ServiceCategory.ELECTRICAL, "Electrical Installations & Repair", "Wrench",
                "Fault finding, rewiring, circuit breaker upgrades, and venue electrical safety checks.",
                "Our certified electricians provide emergency repairs, safety audits, distribution board upgrades, and LED lighting retrofits for venues, offices, and residential properties.",
                "Comprehensive Electrical Diagnostic & Thermal Imaging|Sub-panel & Circuit Breaker Replacement|Indoor & Outdoor Security Lighting Wiring|Energy Efficiency Audits & Compliance Certification",
                120.0, "per callout service", "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80", false, null),

            createService("Marquee Tent & Portable Air Conditioning Systems", ServiceCategory.AIR_CONDITIONING, "Air Conditioning Installation & Servicing", "Wind",
                "High-capacity mobile AC units and spot coolers engineered for marquee tents and auditoriums.",
                "Keep your guests comfortable regardless of external weather. High-capacity package AC units with flexible ducting that delivers whisper-quiet climate control.",
                "10-Ton to 25-Ton Mobile Package HVAC Units|Insulated Fabric Air Ducts & Floor Grilles|Digital Thermostats & Rapid Chill Down Technology|Full On-Site HVAC Maintenance Crew",
                550.0, "per day rental", "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=800&q=80", false, "Climate Tech"),

            createService("HVAC Installation, Preventative Maintenance & Servicing", ServiceCategory.AIR_CONDITIONING, "Air Conditioning Installation & Servicing", "Thermometer",
                "Split system & VRF air conditioner installation, gas refills, filter cleaning, and diagnostics.",
                "Expert AC maintenance for commercial complexes and residential homes. We handle R410A/R32 refrigerant top-ups, compressor repairs, chemical cleaning, and scheduled service contracts.",
                "Deep Chemical Clean & Antibacterial Coil Treatment|Refrigerant Pressure Testing & Gas Top-up|Inverter Compressor & PCB Board Repairs|Preventative Bi-Annual Service Agreements",
                90.0, "per AC unit service", "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=800&q=80", false, null),

            createService("24/7 Dedicated Technical & Equipment Standby Support", ServiceCategory.TECHNICAL_SUPPORT, "Technical & Equipment Support", "ShieldCheck",
                "On-site senior technicians, sound operators, lighting designers, and emergency quick-response crew.",
                "Never risk equipment failure during a live show or critical operational cycle. Our certified crew stays on standby to handle live cueing, troubleshooting, and emergency equipment replacement.",
                "Senior Live Sound & System Technicians|Certified Master Electrician Standby Crew|Immediate Backup Equipment Dispatch Van|Real-Time Live Signal Monitoring",
                250.0, "per day crew shift", "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80", false, null)
        );

        serviceRepository.saveAll(services);
    }

    private Service createService(String name, ServiceCategory cat, String catName, String icon, String shortDesc, String fullDesc, String features, Double price, String unit, String image, boolean popular, String badge) {
        Service s = new Service();
        s.setName(name);
        s.setCategory(cat);
        s.setCategoryName(catName);
        s.setIconName(icon);
        s.setShortDesc(shortDesc);
        s.setFullDesc(fullDesc);
        s.setFeatures(features);
        s.setPriceStarting(price);
        s.setUnit(unit);
        s.setImage(image);
        s.setPopular(popular);
        s.setBadge(badge);
        s.setAvailable(true);
        return s;
    }

    private void seedBookings() {
        List<Service> allServices = serviceRepository.findAll();
        if (allServices.isEmpty()) return;

        Booking b1 = new Booking();
        b1.setReferenceId("OJ-9821");
        b1.setCustomerName("Sarah Jenkins");
        b1.setEmail("sarah.j@apexcorporate.com");
        b1.setPhone("+254 712 345 678");
        b1.setCompany("Apex Corporate Solutions");
        b1.setEventType("Annual Leadership Summit & Awards Night");
        b1.setVenueLocation("Nairobi Serena Hotel Ballroom");
        b1.setEventDate(LocalDate.now().plusDays(15));
        b1.setDurationDays(2);
        b1.setCustomRequirements("Require 32ft x 12ft LED screen stage backdrop and dual wireless lapel mics.");
        b1.setEstimatedCost(3400.0);
        b1.setAssignedEngineer("David Omondi (Lead Audio)");
        b1.setStatus(BookingStatus.CONFIRMED);
        b1.setServices(allServices.subList(1, 3));

        Booking b2 = new Booking();
        b2.setReferenceId("OJ-8430");
        b2.setCustomerName("Marcus Vance");
        b2.setEmail("m.vance@soundwave-ent.com");
        b2.setPhone("+254 722 987 654");
        b2.setCompany("Soundwave Entertainment");
        b2.setEventType("Outdoor Youth Music Activation Festival");
        b2.setVenueLocation("Ngong Racecourse Grounds");
        b2.setEventDate(LocalDate.now().plusDays(30));
        b2.setDurationDays(1);
        b2.setCustomRequirements("Goalpost roof truss 10m x 8m with hazers and CO2 jet cannons.");
        b2.setEstimatedCost(1150.0);
        b2.setStatus(BookingStatus.PENDING_REVIEW);
        b2.setServices(allServices.subList(3, 5));

        bookingRepository.saveAll(List.of(b1, b2));
    }

    private void seedAppointments() {
        Appointment a1 = new Appointment();
        a1.setReferenceId("APT-4102");
        a1.setCustomerName("Captain Anthony Ray");
        a1.setEmail("anthony@skylogistics.org");
        a1.setPhone("+254 701 445 566");
        a1.setPreferredDate(LocalDate.now().plusDays(4));
        a1.setPreferredTimeSlot("10:00 AM - 11:00 AM");
        a1.setMeetingType(MeetingType.ON_SITE_ASSESSMENT);
        a1.setTopic("Staging & Electrical Power Setup for Hangar Launch Event");
        a1.setNotes("Need technical assessment of 3-phase power load at Wilson Airport Hangar 4.");
        a1.setStatus(AppointmentStatus.SCHEDULED);

        appointmentRepository.saveAll(List.of(a1));
    }
}
