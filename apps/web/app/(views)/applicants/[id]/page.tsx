import { getApplicant } from '@/actions/applicant-actions';
import GeneralInfo from '@/components/applicants/general-info';
import { Tab, TabList, TabPanel, TabPanels, TabGroup } from '@headlessui/react';

export default async function Page({ params }: { params: { id: string } }) {
  const applicant = await getApplicant(params.id);
  return (
    <div>
      <TabGroup>
       <TabList className="flex border-b border-gray-200">
          <Tab className="px-4 py-2 text-sm font-medium text-gray-500 border-b-2 border-transparent data-[selected]:border-indigo-500 data-[selected]:text-indigo-600 hover:text-gray-700 hover:border-gray-300 focus:outline-none">
            General Information
          </Tab>
          <Tab className="px-4 py-2 text-sm font-medium text-gray-500 border-b-2 border-transparent data-[selected]:border-indigo-500 data-[selected]:text-indigo-600 hover:text-gray-700 hover:border-gray-300 focus:outline-none">
            Education
          </Tab>
          <Tab className="px-4 py-2 text-sm font-medium text-gray-500 border-b-2 border-transparent data-[selected]:border-indigo-500 data-[selected]:text-indigo-600 hover:text-gray-700 hover:border-gray-300 focus:outline-none">
            Work Experience
          </Tab>
        </TabList>
        <TabPanels className="mt-4">
          <TabPanel>
            <GeneralInfo applicant={applicant}/>
          </TabPanel>
          <TabPanel>Content 2</TabPanel>
          <TabPanel>Content 3</TabPanel>
        </TabPanels>
      </TabGroup>    
    </div>
  )
}
