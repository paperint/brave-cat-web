import Image from 'next/image';

export default function FAQPage() {
  return (
    <div className=" bg-[#A5CF5A] min-h-screen h-full">
      <div
        className="flex flex-row items-center justify-center bg-auto bg-repeat-x bg-center h-[200px]"
        style={{ backgroundImage: `url('/faq/bg_header.webp')` }}
      >
        <Image src="/logo.webp" width={280} height={146} alt="logo" />
      </div>

      <div className=" container flex flex-col text-start gap-4">
        <br />
        <h1 className="text-center text-4xl font-bold">FAQ</h1>
        <h2 className=" text-2xl font-bold">Troubleshooting</h2>
        <b> 1. I can't install/update the game</b>
        <p>
          Make sure you have downloaded/updated the game from the App Store or Google Play Store.
          Following tips if you experience problems when downloading the game:
        </p>
        <p>
          1. Check your device's storage capacity. At times, you might need more than the minimum
          device storage requirement.
        </p>
        <p>2. Update your device to the latest OS.</p>
        <p>
          In addition, please check the minimum system requirements to run the game. iOS: iOS 10 or
          newer, iPhone 5 or newer, iPad 4 or newer, iPod Touch 6 or newer. Android: Android 4.4.4
          or newer, 1 GB RAM.
        </p>
        <br />

        <b>2. iOS - My game crashes</b>
        <p>
          First, make sure that you have the latest iOS (Setting &gt; General &gt; Software update).
          Then check the game update in the app store to update the latest game version. Lastly, try
          to check if the update is complete. If you still have problems running the game, please
          contact the Support team for help.
        </p>
        <p className=" text-white">
          In addition, please check the minimum system requirements to run the game. iOS: iOS 10 or
          newer, iPhone 5 or newer, iPad 4 or newer, iPod Touch 6 or newer. Android: Android 4.4.4
          or newer, 1 GB RAM.
        </p>
        <br />

        <b>3. Android - My game crashes</b>
        <p>
          First, make sure that you have the latest iOS (Setting &gt; About Device). Then check the
          game update in the app store to update the latest game version. Lastly, try to check if
          the update is complete. If you still have problems running the game, please contact the
          Support team for help.
        </p>
        <p className=" text-white">
          Note: In case you are using a jail-broken device, we cannot guarantee that our games will
          run issue-free.
        </p>
        <br />

        <b>4. I can't hear any sound</b>
        <p>
          First, check if your in-game sound settings are “on” (Setting &gt; Volume). If your game
          is still muted try to check your device sound make sure that sound is on
        </p>
        <br />

        <h2 className=" text-2xl font-bold">Account</h2>
        <b>1. Can I use multiple accounts on the same device? (iOS)</b>
        <p>
          Our game does not have a login system. That’s why our game cannot use multiple accounts on
          the same device. But we will have an update in the future about this feature.
        </p>
        <br />

        <b>2. Can I use multiple accounts on the same device? (Android)</b>
        <p>You cannot use multiple accounts on the same device.</p>
        <br />

        <b>3. How can I transfer my game account from Android device to another</b>
        <p>
          When the game has a login menu scene, players choose “Sign In with Google” to transfer
          data and continue playing.
        </p>
        <br />

        <b>4. If I delete the game and everything is gone? (iOS/Android/Guest)</b>
        <p> 4.1 iOS and Guest</p>
        <p>
          As our game does not have a login system, so if a player deleted our game everything will
          reset to a new account. Please be careful when players delete the game.
        </p>
        <p className=" text-white">
          Please take careful consideration prior to making this decision. Your account will be
          deleted effective immediately and cannot be recovered.
        </p>
        <p>4.2 Android</p>
        <p>As our game has a login system when you delete the game all data will not delete.</p>
        <br />

        <b>5. How can I link my account to any social network ?</b>
        <p>You can link only Google.</p>
        <br />

        <h2 className=" text-2xl font-bold">Coin and Payments</h2>
        <b>1. Where can I check my purchase records</b>
        <p>For iOS</p>
        <div className="mx-6">
          1. Open App Store
          <br />
          2. Select : Account - View my account
          <br />
          3. Purchase History - View all your purchase history
        </div>
        <p>For Android</p>
        <div className="mx-6">
          1. Sign in to payments.google.com with your Google Account
          <br />
          2. You can check out your Play Store purchase history under Transactions
          <br />
          3. You can view your receipt by selecting each transaction
        </div>
        <br />
        <b>2. I didn't get my purchased item!</b>

        <p>
          Most of the time, purchased items are delivered immediately. Occasionally, they may take a
          while to arrive. When this delay occurs, it means the purchase is still processing. Don't
          worry, they should arrive soon.
        </p>
        <p>
          Try exiting the game completely and logging in again, this may speed the process along.
        </p>
        <p>
          All purchases are processed by Apple and Google. If you still haven’t received your items
          24 hours after the purchase, please contact the support pages provided below:
        </p>
        <a
          href="https://support.apple.com/en-us/HT201382"
          target="_blank"
          className=" underline text-blue-500"
        >
          Apple Support
        </a>
        <a
          href="https://support.google.com/googleplay/answer/1050566?hl=&ref_topic=3364672Help%20https://support.google.com/googleplay/answer/1050566?hl=en&ref_topic=3364672"
          target="_blank"
          className=" underline text-blue-500"
        >
          Google Play
        </a>
        <br />

        <b>3. I can't buy anything. (Purchase Error) </b>
        <p>
          Exit the game and open again. If it doesn't work, you can try to check your network first
          by reconnect again
        </p>
        <p></p>
        <br />

        <b>4. Available payment methods</b>
        <p>The available payment methods vary by country, but we recommend the following:</p>
        <p>&lt;Apple&gt;</p>
        <div>
          - Credit Card & Debit Card <br />
          - iTunes Prepaid Card <br />- iTunes Gift Card
        </div>
        <p>&lt;Google&gt;</p>
        <div>
          - Credit Card & Debit Card
          <br />
          - Carrier Billing <br />- Google Gift Card & Prepaid Card
        </div>
        <br />

        <b>5. How can I obtain Coins and what they are used for ?</b>
        <p>
          You can obtain coins by playing games and inside the game. There are several ways such as
          pass quests, killing monsters, watching ads, and in-app purchase.
        </p>
        <br />

        <b>6. How can I obtain additional coins and what they are used for ?</b>
        <p>You can obtain additional coins by purchase inside the shop.</p>
        <br />

        <b>7. My coins have disappeared! What happened to my account ?</b>

        <p>
          If you find that your coins have disappeared when you start the game, it is most likely
          that someone has used them. It could be your friend or someone from your family, who
          played.
        </p>
        <p>
          We guarantee that our game will not use your coins automatically under any circumstances.
          All purchases using coins are being performed ONLY on the player's request. Also, all such
          purchases are performed in several steps to prevent any accidental purchases.
        </p>
        <p>Keep your coins safe by locking your device before leaving it.</p>
        <br />

        <b>
          8. I have closed the game or the game crashed while making a purchase. Was my purchase
          canceled ?
        </b>
        <p>If an order was canceled, you will not be charged for your purchase!</p>
        <p>
          If you haven't received the bill via email, it means that the transaction was not
          performed.
        </p>
        <p>
          Please check your order history in iTunes or Google payments for more specific
          information.
        </p>
        <br />

        <b>9. Are there other ways of purchasing coins apart from buying them in the game ?</b>
        <p>
          The only way of purchasing coins in Brave Cat is buying them in the shop using iTunes or
          Google Play billing methods.
        </p>
        <br />

        <h2 className=" text-2xl font-bold">Weapons and Maps</h2>
        <b>1. How can I earn weapons ?</b>
        <p>
          To earn weapons there are several ways. One you will need to purchase with coins. Two you
          will need to collect stars to unlock and buy them. Three you will need to purchase in a
          shop to earn..
        </p>
        <br />

        <b>2. How can I earn a new map?</b>
        <p>
          There is one way is you need to collect the star as each map require, then the game will
          unlock new map for you
        </p>
        <br />

        <b>3. What's is ability for weapons</b>
        <p>
          Each weapon will have their own skill or ability, the cost of the item will represent how
          strong themselve.
        </p>
        <br />

        <b>4. Why can't I buy a weapon or upgrade ?</b>

        <p>
          You need to make sure that your balance is enough to buy weapons or upgrade. If not enough
          you need to make sure that your balance is enough. For Upgrade you need to make sure that
          expertise matches the requirements of upgrade.
        </p>
        <p>&lt;Coin&gt;</p>
        <div className="ml-6">
          1. Play game to earn coins <br /> 2. In-App purchase
          <br />
          3. Watching Ads
          <br />
          4. Pass mission
          <br /> 5. Kill more monsters.
        </div>
        <p>&lt;Expertise&gt;</p>
        <div className="ml-6">1. Kill Monster</div>
        <br />

        <h2 className=" text-2xl font-bold"> Update & Feedback</h2>
        <b>1. Where can I submit my feedback for the game ?</b>

        <p>
          All your opinions, suggestions, and ideas are invaluable to us! Please submit your
          feedback to the Tomi Tech 24 Co., Ltd. Facebook Fan Page or our website{' '}
          <a
            href=" https://tomi4.tomitech24.com/"
            target="_blank"
            className=" underline text-blue-500"
          >
            https://tomi4.tomitech24.com/
          </a>
        </p>
        <p>
          Every opinion or idea helps us make the game better. You’re welcome to present every idea.
        </p>

        <a
          href="https://www.facebook.com/people/Tomi-Tech-24-Co-Ltd/61564938170249/"
          target="_blank"
          className=" underline text-blue-500"
        >
          Facebook
        </a>
        <a
          href="https://tomi4.tomitech24.com/"
          target="_blank"
          className=" underline text-blue-500"
        >
          Website
        </a>
        <br />
        <b>2. When is the next update?</b>

        <p>
          Our Designer team is constantly working on improving the game and creating new features,
          Monster, Character, Weapons and other amazing content. Please wait for our new update
          soon, by visiting our facebook to check all the latest news.
        </p>
        <p>
          Every opinion or idea helps us make the game better. You’re welcome to present every idea.
        </p>
      </div>
      <br />
      <br />
    </div>
  );
}
