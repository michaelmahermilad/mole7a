import Head from 'next/head';
import ChurchHistorySection from '@/Components/ChurchHistorySection';

export default function ChurchHistoryPage() {
  return (
    <>
      <Head>
        <title>تاريخ كنيسة السيدة العذراء بالمليحة</title>
      </Head>
      <main className="px-4 py-8 sm:px-6">
        <ChurchHistorySection />
      </main>
    </>
  );
}
