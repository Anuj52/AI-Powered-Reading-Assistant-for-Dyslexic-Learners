// Reading passages for different books
export const books = {
    'little-prince': {
        id: 'little-prince',
        title: 'The Little Prince',
        author: 'Antoine de Saint-Exupéry',
        chapters: [
            {
                id: 1,
                title: 'Chapter 1: The Drawing',
                text: 'Once when I was six years old I saw a magnificent picture in a book. It was a picture of a boa constrictor swallowing an animal.'
            },
            {
                id: 2,
                title: 'Chapter 2: The Desert',
                text: 'So I lived my life alone, without anyone that I could really talk to. Then I had an accident with my plane in the Desert of Sahara.'
            },
            {
                id: 3,
                title: 'Chapter 3: The Stars',
                text: 'The stars were shining brightly in the night sky. Little bear looked up and wondered how far away they were.'
            }
        ]
    },
    'charlottes-web': {
        id: 'charlottes-web',
        title: "Charlotte's Web",
        author: 'E.B. White',
        chapters: [
            {
                id: 1,
                title: 'Chapter 1: Before Breakfast',
                text: 'Where is Papa going with that axe? said Fern to her mother as they were setting the table for breakfast.'
            },
            {
                id: 2,
                title: 'Chapter 2: Wilbur',
                text: 'Fern loved Wilbur more than anything. She loved to stroke him and feed him and put him to bed.'
            }
        ]
    },
    'giving-tree': {
        id: 'giving-tree',
        title: 'The Giving Tree',
        author: 'Shel Silverstein',
        chapters: [
            {
                id: 1,
                title: 'The Beginning',
                text: 'Once there was a tree and she loved a little boy. Every day the boy would come and play.'
            },
            {
                id: 2,
                title: 'Growing Up',
                text: 'The boy grew older and the tree was often alone. But the tree still loved the boy very much.'
            }
        ]
    },
    'wild-things': {
        id: 'wild-things',
        title: 'Where the Wild Things Are',
        author: 'Maurice Sendak',
        chapters: [
            {
                id: 1,
                title: 'Max',
                text: 'The night Max wore his wolf suit and made mischief of one kind and another his mother called him wild thing.'
            },
            {
                id: 2,
                title: 'The Journey',
                text: 'That very night in Max room a forest grew and grew until the walls became the world all around.'
            }
        ]
    }
};

export const getBook = (bookId) => {
    return books[bookId] || books['little-prince'];
};

export const getChapter = (bookId, chapterId) => {
    const book = getBook(bookId);
    return book.chapters.find(c => c.id === chapterId) || book.chapters[0];
};

export const getAllBooks = () => {
    return Object.values(books);
};
