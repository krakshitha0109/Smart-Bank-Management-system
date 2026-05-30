package com.bank.bankapp;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/account")
public class AccountController {

    @Autowired
    private AccountRepository repo;

    @Autowired
    private TransactionRepository txnRepo;

    // ✅ CREATE ACCOUNT
    @PostMapping("/create")
    public String createAccount(@RequestBody Account acc) {

        // default status
        if (acc.getStatus() == null || acc.getStatus().isEmpty()) {
            acc.setStatus("ACTIVE");
        }

        repo.save(acc);

        return "✅ Account Saved to DB";
    }

    // 💰 DEPOSIT
    @PutMapping("/deposit/{accNo}/{amount}")
    public String deposit(@PathVariable int accNo,
                          @PathVariable double amount) {

        Account acc = repo.findById(accNo).orElse(null);

        if (acc == null)
            return "❌ Account not found";

        // 🚫 BLOCK CHECK
        if (acc.getStatus().equalsIgnoreCase("BLOCKED") ||
        	    acc.getStatus().equalsIgnoreCase("CLOSED"))
        	return "🚫 Account is " + acc.getStatus();
           

        acc.setBalance(acc.getBalance() + amount);
        repo.save(acc);

        // 🔥 SAVE TRANSACTION
        Transaction t = new Transaction();
        t.setAccountNumber(accNo);
        t.setName(acc.getName());
        t.setType("DEPOSIT");
        t.setAmount(amount);

        txnRepo.save(t);

        return "✅ Amount Deposited";
    }

    // 💸 WITHDRAW
    @PutMapping("/withdraw/{accNo}/{amount}")
    public String withdraw(@PathVariable int accNo,
                           @PathVariable double amount) {

        Account acc = repo.findById(accNo).orElse(null);

        if (acc == null)
            return "❌ Account not found";

        if (acc.getStatus().equalsIgnoreCase("BLOCKED") ||
        	    acc.getStatus().equalsIgnoreCase("CLOSED"))
        	return "🚫 Account is " + acc.getStatus();

        if (acc.getBalance() < amount)
            return "❌ Insufficient Balance";

        acc.setBalance(acc.getBalance() - amount);
        repo.save(acc);

        // 🔥 SAVE TRANSACTION
        Transaction t = new Transaction();
        t.setAccountNumber(accNo);
        t.setName(acc.getName());
        t.setType("WITHDRAW");
        t.setAmount(amount);

        txnRepo.save(t);

        return "✅ Amount Withdrawn";
    }
 // 💸 TRANSFER MONEY
    @PutMapping("/transfer/{fromAcc}/{toAcc}/{amount}")
    public String transferMoney(@PathVariable int fromAcc,
                                @PathVariable int toAcc,
                                @PathVariable double amount) {

        Account sender = repo.findById(fromAcc).orElse(null);
        Account receiver = repo.findById(toAcc).orElse(null);

        // CHECK ACCOUNTS
        if (sender == null)
            return "❌ Sender account not found";

        if (receiver == null)
            return "❌ Receiver account not found";

        // CHECK STATUS
        if (!sender.getStatus().equalsIgnoreCase("ACTIVE"))
            return "❌ Sender account is " + sender.getStatus();

        if (!receiver.getStatus().equalsIgnoreCase("ACTIVE"))
            return "❌ Receiver account is " + receiver.getStatus();

        // CHECK BALANCE
        if (sender.getBalance() < amount)
            return "❌ Insufficient Balance";

        // TRANSFER
        sender.setBalance(sender.getBalance() - amount);
        receiver.setBalance(receiver.getBalance() + amount);

        repo.save(sender);
        repo.save(receiver);

        // 🔥 SAVE SENDER TRANSACTION
        Transaction t1 = new Transaction();
        t1.setAccountNumber(fromAcc);
        t1.setType("TRANFERED");
        t1.setAmount(amount);
        t1.setName(sender.getName());

        txnRepo.save(t1);

        // 🔥 SAVE RECEIVER TRANSACTION
        Transaction t2 = new Transaction();
        t2.setAccountNumber(toAcc);
        t2.setType("RECEIVED");
        t2.setAmount(amount);
        t2.setName(receiver.getName());
        

        txnRepo.save(t2);

        return "✅ Money Transferred Successfully";
    }

    // 📜 TRANSACTION HISTORY
    @GetMapping("/transactions/{accNo}")
    public List<Transaction> getTransactions(@PathVariable int accNo) {

        return txnRepo.findByAccountNumber(accNo);
    }

    // 🚫 BLOCK ACCOUNT
    @PutMapping("/block/{accNo}")
    public String blockAccount(@PathVariable int accNo) {

        Account acc = repo.findById(accNo).orElse(null);

        if (acc == null)
            return "❌ Account not found";

        // ❌ CLOSED accounts cannot be blocked again
        if (acc.getStatus().equalsIgnoreCase("CLOSED")) {
            return "❌ CLOSED account cannot be modified";
        }

        acc.setStatus("BLOCKED");

        repo.save(acc);

        return "🚫 Account Blocked";
    }

    // ✅ ACTIVATE ACCOUNT
    @PutMapping("/activate/{accNo}")
    public String activateAccount(@PathVariable int accNo) {

        Account acc = repo.findById(accNo).orElse(null);

        if (acc == null)
            return "❌ Account not found";

        // ❌ CLOSED accounts cannot be activated
        if (acc.getStatus().equalsIgnoreCase("CLOSED")) {
            return "❌ Permanently CLOSED account cannot be activated";
        }

        acc.setStatus("ACTIVE");

        repo.save(acc);

        return "✅ Account Activated";
    }

    // 💳 CHECK BALANCE
    @GetMapping("/balance/{accNo}")
    public String getBalance(@PathVariable int accNo) {

        Account acc = repo.findById(accNo).orElse(null);

        if (acc == null)
            return "❌ Account not found";

        return "💰 Balance = ₹ " + acc.getBalance();
    }
 // ❌ CLOSE ACCOUNT
    @PutMapping("/close/{accNo}")
    public String closeAccount(@PathVariable int accNo) {

        Account acc = repo.findById(accNo).orElse(null);

        if (acc == null)
            return "❌ Account not found";

        acc.setStatus("CLOSED");

        repo.save(acc);

        return "❌ Account Closed Permanently";
    }
    

//LOGIN API
@GetMapping("/login/{accNo}/{pin}")
public String login(@PathVariable int accNo,
                 @PathVariable int pin) {

 Account acc = repo.findById(accNo).orElse(null);

 if(acc == null)
     return "Account Not Found";

 if(acc.getPin() != pin)
     return "Invalid PIN";

 if(!acc.getStatus().equalsIgnoreCase("ACTIVE"))
     return "Account is " + acc.getStatus();

 return "SUCCESS";
}



@GetMapping("/details/{accNo}")
public Account getDetails(@PathVariable int accNo) {

    Account acc = repo.findById(accNo).orElse(null);

    if(acc == null)
        return null;

    return acc;
}

@PutMapping("/reset-pin/{accNo}/{name}/{newPin}")
public String resetPin(
        @PathVariable int accNo,
        @PathVariable String name,
        @PathVariable int newPin) {

    Account acc =
       repo.findById(accNo).orElse(null);

    if(acc == null) {

        return "Account Not Found";
    }

    if(!acc.getName().equalsIgnoreCase(name)) {

        return "Invalid Customer Name";
    }

    acc.setPin(newPin);

    repo.save(acc);

    return "PIN Updated Successfully";
}
@PutMapping("/change-pin/{accNo}/{oldPin}/{newPin}")
public String changePin(
        @PathVariable int accNo,
        @PathVariable int oldPin,
        @PathVariable int newPin) {

    Account acc =
            repo.findById(accNo).orElse(null);

    if(acc == null) {
        return "Account Not Found";
    }

    if(acc.getPin() != oldPin) {
        return "Old PIN Incorrect";
    }

    acc.setPin(newPin);

    repo.save(acc);

    return "PIN Changed Successfully";
}
}
