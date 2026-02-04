import Card from '../components/DashboardCard/Card';

const Dashboard = () => {
const cardData = [
  {
    title: 'Product',
    route: '/products',
    isComplete: true,
  },
  {
    title: 'Nested Checkbox',
    route: '/nested-checkbox',
    isComplete: false,
  },
  {
    title: 'File Explorer',
    route: '/file-explorer',
    isComplete: false,
  },
  {
    title: 'Data Table',
    route: '/data-table',
    isComplete: false,
  },
  {
    title: 'Drag & Drop',
    route: '/drag-and-drop',
    isComplete: false,
  },
  {
    title: 'Kanban Board',
    route: '/kanban-board',
    isComplete: false,
  },
  {
    title: 'Tree Navigation',
    route: '/tree-navigation',
    isComplete: false,
  },
  {
    title: 'Event Management',
    route: '/event-management',
    isComplete: false,
  },
  {
    title: 'Cinema Hall',
    route: '/cinema-hall',
    isComplete: false,
  },
  {
    title: 'Grid Light-2',
    route: '/grid-light-2',
    isComplete: false,
  },
  {
    title: 'Grid Light-1',
    route: '/grid-light-1',
    isComplete: false,
  },
  {
    title: 'Bishop Move',
    route: '/bishap-move',
    isComplete: false,
  },
  {
    title: 'Image Carousel',
    route: '/image-carousel',
    isComplete: false,
  },
  {
    title: 'MultiSelect DropDown',
    route: '/mutliselect-dropdown',
    isComplete: true,
  },
  {
    title: 'Sticky Notes',
    route: '/sticky-notes',
    isComplete: false,
  },
  {
    title: 'Nested comments',
    route: '/nested-comments',
    isComplete: true,
  },
  {
    title: 'Infinte scroll',
    route: '/infinite-scroll',
    isComplete: false,
  },
  {
    title: 'Accordion',
    route: '/accordion',
    isComplete: true,
  },
];

    return (
        <div style={styles.grid}>
            {cardData?.map((item, index) => {
                return (
                    <Card
                        title={item.title}
                        route={item.route}
                        key={index}
                        isComplete = {item.isComplete}
                    />
                )
            })}
        </div>
    );
};

export default Dashboard;

const styles = {
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
        gap: '20px',
    },
};
