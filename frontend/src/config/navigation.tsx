import {
  HomeOutlined,
  BookOutlined,
  ReadOutlined,
  InfoCircleOutlined,
  PhoneOutlined,
  TeamOutlined,
  SafetyOutlined,
  DollarOutlined,
  RocketOutlined,
  FileTextOutlined,
  ApiOutlined,
  CustomerServiceOutlined,
  ToolOutlined,
  CodeOutlined,
  MobileOutlined,
  DatabaseOutlined,
  CloudOutlined,
  LineChartOutlined,
  BulbOutlined,
  CameraOutlined,
  HeartOutlined,
} from '@ant-design/icons';

export interface NavigationItem {
  key: string;
  label: string;
  icon: React.ReactNode;
  path: string;
  children?: NavigationItem[];
}

export interface MegaMenuSection {
  title: string;
  items: NavigationItem[];
}

export interface MegaMenuConfig {
  sections: MegaMenuSection[];
  footer?: {
    label: string;
    icon: React.ReactNode;
    path: string;
  };
}

// Course Categories
export const courseCategories: NavigationItem[] = [
  {
    key: 'web-development',
    label: 'Web Development',
    icon: <CodeOutlined />,
    path: '/courses?category=web-development',
  },
  {
    key: 'mobile-development',
    label: 'Mobile Development',
    icon: <MobileOutlined />,
    path: '/courses?category=mobile-development',
  },
  {
    key: 'data-science',
    label: 'Data Science',
    icon: <DatabaseOutlined />,
    path: '/courses?category=data-science',
  },
  {
    key: 'cloud-computing',
    label: 'Cloud Computing',
    icon: <CloudOutlined />,
    path: '/courses?category=cloud-computing',
  },
  {
    key: 'business',
    label: 'Business & Marketing',
    icon: <LineChartOutlined />,
    path: '/courses?category=business',
  },
  {
    key: 'design',
    label: 'Design & UX',
    icon: <BulbOutlined />,
    path: '/courses?category=design',
  },
  {
    key: 'photography',
    label: 'Photography & Video',
    icon: <CameraOutlined />,
    path: '/courses?category=photography',
  },
  {
    key: 'personal-development',
    label: 'Personal Development',
    icon: <HeartOutlined />,
    path: '/courses?category=personal-development',
  },
];

// Resources
export const resourceItems: NavigationItem[] = [
  {
    key: 'docs',
    label: 'Documentation',
    icon: <ReadOutlined />,
    path: '/docs',
  },
  {
    key: 'api',
    label: 'API Reference',
    icon: <ApiOutlined />,
    path: '/api',
  },
  {
    key: 'blog',
    label: 'Blog & Tutorials',
    icon: <FileTextOutlined />,
    path: '/blog',
  },
  {
    key: 'help',
    label: 'Help Center',
    icon: <CustomerServiceOutlined />,
    path: '/help',
  },
  {
    key: 'community',
    label: 'Community Forum',
    icon: <TeamOutlined />,
    path: '/community',
  },
  {
    key: 'status',
    label: 'System Status',
    icon: <ToolOutlined />,
    path: '/status',
  },
];

// Company
export const companyItems: NavigationItem[] = [
  {
    key: 'about',
    label: 'About Us',
    icon: <InfoCircleOutlined />,
    path: '/about',
  },
  {
    key: 'contact',
    label: 'Contact Us',
    icon: <PhoneOutlined />,
    path: '/contact',
  },
  {
    key: 'careers',
    label: 'Careers',
    icon: <TeamOutlined />,
    path: '/careers',
  },
  {
    key: 'security',
    label: 'Security & Privacy',
    icon: <SafetyOutlined />,
    path: '/security',
  },
  {
    key: 'pricing',
    label: 'Pricing Plans',
    icon: <DollarOutlined />,
    path: '/pricing',
  },
  {
    key: 'enterprise',
    label: 'Enterprise Solutions',
    icon: <RocketOutlined />,
    path: '/enterprise',
  },
];

// Mega Menu Configurations
export const coursesMegaMenu: MegaMenuConfig = {
  sections: [
    {
      title: 'Development',
      items: courseCategories.slice(0, 4),
    },
    {
      title: 'Business & Creative',
      items: courseCategories.slice(4),
    },
  ],
  footer: {
    label: 'Browse All Courses',
    icon: <BookOutlined />,
    path: '/courses',
  },
};

export const resourcesMegaMenu: MegaMenuConfig = {
  sections: [
    {
      title: 'Learn',
      items: resourceItems.slice(0, 3),
    },
    {
      title: 'Support',
      items: resourceItems.slice(3),
    },
  ],
};

export const companyMegaMenu: MegaMenuConfig = {
  sections: [
    {
      title: '',
      items: companyItems,
    },
  ],
};

// Main Navigation Items
export const mainNavigation: NavigationItem[] = [
  {
    key: 'home',
    label: 'Home',
    icon: <HomeOutlined />,
    path: '/',
  },
  {
    key: 'courses',
    label: 'Courses',
    icon: <BookOutlined />,
    path: '/courses',
    children: courseCategories,
  },
  {
    key: 'resources',
    label: 'Resources',
    icon: <ReadOutlined />,
    path: '#',
    children: resourceItems,
  },
  {
    key: 'company',
    label: 'Company',
    icon: <InfoCircleOutlined />,
    path: '#',
    children: companyItems,
  },
];

// Flatten all navigation items for mobile menu
export const getAllNavigationItems = (): NavigationItem[] => {
  const items: NavigationItem[] = [];
  
  // Add home
  items.push(mainNavigation[0]);
  
  // Add all course categories
  items.push({
    key: 'courses-main',
    label: 'All Courses',
    icon: <BookOutlined />,
    path: '/courses',
  });
  courseCategories.forEach(item => items.push(item));
  
  // Add all resources
  resourceItems.forEach(item => items.push(item));
  
  // Add all company items
  companyItems.forEach(item => items.push(item));
  
  return items;
};
