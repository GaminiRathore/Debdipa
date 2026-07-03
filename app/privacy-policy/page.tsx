import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | Debdipa\'s Healing Mantra',
  description: 'Privacy Policy for Debdipa\'s Healing Mantra. Learn how we collect, use, and protect your personal information.',
};

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* Header Hero Section */}
      <section className="bg-[#3d1a6e] py-16 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
            Privacy Policy
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none text-gray-700 space-y-6">

            <div>
              <p className="text-base leading-relaxed">
                This Privacy Policy describes how Debdipa&apos;s Healing Mantra ("we", "us", or "our") collects, uses, and discloses personal information when you visit our website (the "Site").
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#3d1a6e] mb-4">Information Collection and Use</h2>
              <p className="text-base leading-relaxed mb-4">
                While using our Site, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you. Personally identifiable information may include, but is not limited to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-base">
                <li>Email address</li>
                <li>Name</li>
                <li>Phone number</li>
                <li>Address</li>
                <li>Cookies and Usage Data</li>
              </ul>
              <p className="text-base leading-relaxed mt-4">
                We may use your personal information to contact you with newsletters, marketing, or promotional materials and other information that may be of interest to you. You may opt-out of receiving any, or all, of these communications from us by following the unsubscribe link or instructions provided in any email we send.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#3d1a6e] mb-4">Log Data</h2>
              <p className="text-base leading-relaxed">
                We collect information that your browser sends whenever you visit our Site ("Log Data"). This Log Data may include information such as your computer's Internet Protocol ("IP") address, browser type, browser version, the pages of our Site that you visit, the time and date of your visit, the time spent on those pages, and other statistics.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#3d1a6e] mb-4">Cookies</h2>
              <ul className="list-disc list-inside space-y-2 text-base">
                <li>Cookies are files with a small amount of data, which may include an anonymous unique identifier.</li>
                <li>Cookies are sent to your browser from a website and stored on your computer's hard drive.</li>
              </ul>
              <p className="text-base leading-relaxed mt-4">
                We use "cookies" to collect information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our Site.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#3d1a6e] mb-4">Security</h2>
              <p className="text-base leading-relaxed">
                The security of your personal information is important to us, but remember that no method of transmission over the Internet, or method of electronic storage, is 100% secure. While we strive to use commercially acceptable means to protect your personal information, we cannot guarantee its absolute security.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#3d1a6e] mb-4">Links to Other Sites</h2>
              <p className="text-base leading-relaxed">
                Our Site may contain links to other sites that are not operated by us. If you click on a third-party link, you will be directed to that third party's site. We strongly advise you to review the Privacy Policy of every site you visit.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#3d1a6e] mb-4">Changes to This Privacy Policy</h2>
              <ul className="list-disc list-inside space-y-2 text-base">
                <li>We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.</li>
                <li>You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.</li>
              </ul>
            </div>

            <div className="bg-[#fdf8f3] p-6 rounded-lg">
              <h2 className="text-2xl font-bold text-[#3d1a6e] mb-4">Contact Us</h2>
              <p className="text-base leading-relaxed">
                If you have any questions about this Privacy Policy, please contact us at <a href="mailto:debdipashealingmantra@gmail.com" className="text-[#c9902a] hover:underline font-semibold">debdipashealingmantra@gmail.com</a>
              </p>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
