// ==========================
// DATABASE
// ==========================
const database = {
    p1: {
        id: "p1",
        author: { name: "Mira", email: "mira@trendpulse.dev", verified: true },
        content: "Meet @sara at the hub #js #async",
        engagement: { likes: 12, shares: 2, comments: 4 },
        createdAt: "2026-04-01T09:00:00.000Z"
    },
    p2: {
        id: "p2",
        author: { name: "Rami", email: "invalid-email", verified: false },
        content: "Checkout #node tutorials",
        engagement: { likes: 3 },
        createdAt: "2026-04-02T11:30:00.000Z"
    }
};

// ==========================
// 1) describePostForUi
// ==========================
function describePostForUi(post) {
    const { author: { name } } = post;

    const merged = {
        ...post,
        meta: { channel: "web" }
    };

    const keysCount = Object.keys(merged).length;

    return {
        title: post.id,
        authorName: name,
        keysCount
    };
}

// ==========================
// 2) getEngagementTotals
// ==========================
function getEngagementTotals(post) {
    return {
        likes: (+post.engagement?.likes) ?? 0,
        shares: (+post.engagement?.shares) ?? 0,
        comments: (+post.engagement?.comments) ?? 0
    };
}

// ==========================
// 3) fetchPostById
// ==========================
function fetchPostById(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
        if (database[id]) {
            resolve({ ...database[id] }); // copy
        } else {
            reject("NOT_FOUND");
        }
        }, 30);
    });
}

async function demoFetch() {
    try {
        const post = await fetchPostById("p1");
        console.log(post);
    } catch (e) {
        console.log(e);
    } finally {
        console.log("done");
    }
}

// ==========================
// 4) Regex Analysis
// ==========================
const emailOk = /^[\w.-]+@[\w.-]+\.\w{2,}$/;
const hashTag = /#[\w؀-ۿ]+/g;
const mention = /@[\w]+/g;

function analyzePostText(post) {
    const emailValid = emailOk.test(post.author.email);

    const tags = post.content.match(hashTag) || [];
    const mentions = post.content.match(mention) || [];

    return { emailValid, tags, mentions };
}

// ==========================
// 5) Event Loop (شرح فقط)
// 1, 4, 3, 2
// sync أولاً
// Promise بعدها
// setTimeout آخر شي
// ==========================

// ==========================
// 6) Date + Timer
// ==========================
function formatIsoDateOnly(iso) {
    const d = new Date(iso);

    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function startRefreshDemo(onTick) {
    let n = 0;

    const id = setInterval(() => {
        n++;
        onTick(n);

        if (n >= 3) {
        clearInterval(id);
        }
    }, 200);
}

// ==========================
// 7) MAIN FLOW
// ==========================
async function runTrendPulsePhase2() {
    const ids = ["p1", "p2"];

    let loaded = 0;
    let validEmails = 0;
    let invalidAuthorId = null;
    let datesFormatted = [];

    for (let id of ids) {
    try {
        const post = await fetchPostById(id);
        loaded++;

        const analysis = analyzePostText(post);

        if (analysis.emailValid) {
        validEmails++;
        } else if (!invalidAuthorId) {
        invalidAuthorId = post.id;
        }

        const date = formatIsoDateOnly(post.createdAt);
        datesFormatted.push(date);

    } catch (e) {
        console.log("Error:", e);
    }
    }

    return {
    loaded,
    validEmails,
    invalidAuthorId,
    datesFormatted
    };
}


// اختبار fetch
// demoFetch();

// اختبار describePost
// console.log(describePostForUi(database.p1));

// اختبار engagement
// console.log(getEngagementTotals(database.p1));

// اختبار regex
// console.log(analyzePostText(database.p1));

// اختبار timer
// startRefreshDemo((n) => {
//     console.log("Tick:", n);
// });


runTrendPulsePhase2().then(result => {
    console.log("Final Result:", result);
});