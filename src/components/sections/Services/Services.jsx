import { useEffect, useState } from "react";
import styles from "./Services.module.css";
import Card from "../../ui/Card/Card";

const Services = () => {
  const services = [
    {
      id: 1,
      title: "DOT Physicals",
      description:
        "A medical examination required for commercial drivers to ensure they meet the physical and mental standards necessary for safe operation of commercial vehicles.",
    },
    {
      id: 2,
      title: "Acute Care",
      description:
        "Short-term medical treatment for severe injuries, sudden illnesses, or urgent health conditions that require immediate attention.",
    },
    {
      id: 3,
      title: "Chronic Disease Management",
      description:
        "Systematic approach to healthcare that helps individuals manage long-term health conditions effectively, improving their quality of life and health outcomes.",
    },
    {
      id: 4,
      title: "Medication Management",
      description:
        "Systematic process of organizing and overseeing all aspects of a person's medication regimen to ensure its effectiveness and safety.",
    },
    {
      id: 5,
      title: "Medicare Physical",
      description:
        "One-time preventive visit available within the first 12 months of enrolling in Medicare Part B.",
    },
    {
      id: 6,
      title: "Dementia Care (Mental & Physical)",
      description:
        "Specialized support and services designed to assist individuals living with dementia, helping them maintain their quality of life and manage daily challenges associated with the condition.",
    },
    {
      id: 7,
      title: "Palliative Care",
      description:
        "Specialized form of care that provides symptom relief, comfort and support to people living with serious or chronic illnesses.",
    },
    {
      id: 8,
      title: "Well Child Physicals",
      description:
        "Children who attend their regular Well Child and physical appointments experience reduced hospitalizations and emergency room visits, something all parents can appreciate.",
    },
    {
      id: 9,
      title: "Transitional Care",
      description:
        "Healthcare service designed to support patients as they move from one care setting to another, particularly from a hospital to home or another facility.",
    },
    {
      id: 10,
      title: "Sports Physicals",
      description:
        "A sports physical, also known as a pre-participation physical examination (PPE), is a medical check-up designed to assess an individual's overall health and fitness levels before participating in sports.",
    },
    {
      id: 11,
      title: "Weight Loss Management",
      description:
        "Structured, evidence-based approach that helps individuals achieve and maintain healthy weight loss through a combination of personalized strategies.",
    },
    {
      id: 12,
      title: "Sutures & Wound Care",
      description:
        "The comprehensive management of wounds and sutures, which includes cleaning, monitoring, and promoting healing in injuries to the skin and underlying structures.",
    },
    {
      id: 13,
      title: "Preventive Care",
      description:
        "Preventive care services aimed at preventing illnesses, detecting potential health issues early, and maintaining overall well-being.",
    },
    {
      id: 14,
      title: "Specialist Referrals",
      description:
        "Specialist referrals and recommendations for healthcare providers or specialists in a specific area of medicine.",
    },
    {
      id: 15,
      title: "Incision & Drainage",
      description:
        "Incision and drainage (I&D) is used to treat localized soft tissue infections, such as abscesses. The procedure involves making a small surgical incision to allow infected fluid to escape, relieving pressure and facilitating healing.",
    },
    {
      id: 16,
      title: "IV Fluids & Medications",
      description:
        "Receive IV fluids and medications administered by our experienced medical staff to help treat dehydration, illness, and other conditions requiring intravenous therapy.",
    },
    {
      id: 17,
      title: "Lab Draws & Blood Work",
      description:
        "Convenient blood draws and laboratory specimen collection performed with care and precision to support accurate testing and timely results.",
    },
    {
      id: 18,
      title: "EKG & Diagnostic Testing",
      description:
        "An EKG (electrocardiogram) is a non-invasive test that measures the heart's electrical activity, helping to diagnose various heart conditions.",
    },
  ];

  const [selectedService, setSelectedService] = useState(null);

  const splitIndex = Math.ceil(services.length / 2);
  const firstColumnServices = services.slice(0, splitIndex);
  const secondColumnServices = services.slice(splitIndex);

  useEffect(() => {
    if (!selectedService) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setSelectedService(null);
    }, 7000);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [selectedService]);

  const handleClick = (service) => {
    setSelectedService(service);
  };

  const renderService = (service) => {
    const isSelected = selectedService?.id === service.id;

    return (
      <li
        key={service.id}
        className={`${styles.item} ${
          isSelected ? styles.selectedItem : ""
        }`}
        onClick={() => handleClick(service)}
      >
        <span className={styles.check}>✓</span>
        {service.title}
      </li>
    );
  };

  return (
    <section id="services" className={styles.wrapper}>
      <div className={styles.container}>
        <h2 className={styles.heading}>
          Services, Conditions
          <br />
          <span className={styles.highlight}>and Procedures</span>
        </h2>

        <div className={styles.columns}>
          <ul className={styles.list}>
            {firstColumnServices.map(renderService)}
          </ul>

          <ul className={styles.list}>
            {secondColumnServices.map(renderService)}
          </ul>
        </div>

        {selectedService && (
          <Card className={styles.customAlert}>
            <h3>{selectedService.title}</h3>
            <p>{selectedService.description}</p>
          </Card>
        )}
      </div>
    </section>
  );
};

export default Services;