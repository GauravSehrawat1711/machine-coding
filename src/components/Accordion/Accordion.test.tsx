import { render, screen } from '@testing-library/react';
import AccordionWrapper from './Accordion';
import userEvent from '@testing-library/user-event';
const items = [
    {
        id: 1,
        title: 'Item 1',
        content: 'Content 1',
    },
    {
        id: 2,
        title: 'Item 2',
        content: 'Content 2',
    },
];
describe('Test for accordian Wrapper', () => {
    test('renders all accordion titles', () => {
        render(<AccordionWrapper item={items} allowMultiple={false} />);
        expect(screen.getByText('Item 1')).toBeInTheDocument();
        expect(screen.getByText('Item 2')).toBeInTheDocument();
    });
    test('opens only one accordion item at a time', async () => {
        const user = userEvent.setup();
        render(<AccordionWrapper item={items} />);
        let node = screen.getByText('Item 1')
        await user.click(node);
        expect(screen.getByText('Content 1')).toBeInTheDocument();

        await user.click(screen.getByText('Item 2'));
        expect(screen.getByText('Content 2')).toBeInTheDocument();

        // Item 1 should be closed
        expect(
            screen.queryByText('Content 1')
        ).not.toBeInTheDocument();
    });
        test('opens only one accordion item and again click it should hide', async () => {
        let user = userEvent.setup()
        render(<AccordionWrapper item={items}/>)
        let node = screen.getByText('Item 1')
        await user.click(node);

        expect(screen.getByText('Content 1')).toBeInTheDocument();
        await user.click(node);
        expect(screen.queryByText('Content 1')).not.toBeInTheDocument();
 
    });

})