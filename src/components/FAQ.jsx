import { useState } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';

function FAQ() {
  const [activeIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "¿Qué es TechPro y cómo puede ayudar a mi negocio?",
      answer: "TechPro es una plataforma integral de soluciones tecnológicas diseñada para optimizar procesos empresariales. Ayudamos a automatizar tareas, mejorar la eficiencia operativa y proporcionar análisis en tiempo real para tomar mejores decisiones de negocio."
    },
    {
      question: "¿Cuánto tiempo toma implementar TechPro?",
      answer: "El tiempo de implementación varía según el tamaño de tu empresa y las necesidades específicas. En promedio, la mayoría de nuestros clientes están completamente operativos en 2-4 semanas. Ofrecemos soporte completo durante todo el proceso de implementación."
    },
    {
      question: "¿Ofrecen soporte técnico y capacitación?",
      answer: "Sí, ofrecemos soporte técnico 24/7 para todos nuestros planes premium. Además, proporcionamos capacitación completa para tu equipo, incluyendo sesiones en vivo, documentación detallada y videos tutoriales. Nuestro equipo de expertos está siempre disponible para ayudarte."
    },
    {
      question: "¿Es segura la plataforma?",
      answer: "La seguridad es nuestra máxima prioridad. Utilizamos encriptación de nivel empresarial, cumplimos con los estándares ISO 27001, y realizamos auditorías de seguridad regulares. Todos tus datos están protegidos con múltiples capas de seguridad y respaldos automáticos diarios."
    },
    {
      question: "¿Puedo integrar TechPro con mis herramientas actuales?",
      answer: "Absolutamente. TechPro se integra con más de 100 herramientas populares como Salesforce, HubSpot, Slack, Microsoft 365, Google Workspace, y muchas más. También ofrecemos una API robusta para integraciones personalizadas."
    },
    {
      question: "¿Qué pasa si necesito cancelar mi suscripción?",
      answer: "Puedes cancelar tu suscripción en cualquier momento sin penalizaciones. No hay contratos de largo plazo obligatorios. Si cancelas, mantendrás acceso a la plataforma hasta el final de tu período de facturación actual, y puedes exportar todos tus datos."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        {/* Encabezado de la sección */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Preguntas Frecuentes
          </h2>
          <p className="text-lg text-gray-600">
            Encuentra respuestas a las preguntas más comunes sobre TechPro
          </p>
        </div>

        {/* Lista de FAQs con acordeón */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              {/* Pregunta - Botón clickeable */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <h3 className="text-lg font-semibold text-gray-900 pr-4">
                  {faq.question}
                </h3>
                <span className="shrink-0 text-blue-600">
                  {activeIndex === index ? (
                    <FaChevronUp className="w-5 h-5" />
                  ) : (
                    <FaChevronDown className="w-5 h-5" />
                  )}
                </span>
              </button>

              {/* Respuesta - Acordeón animado */}
              <div
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  activeIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-5 pt-2">
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Llamado a la acción */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            ¿No encuentras lo que buscas?
          </p>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
            Contacta con Soporte
          </button>
        </div>
      </div>
    </section>
  );
}

export default FAQ;

